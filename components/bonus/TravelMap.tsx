"use client";

import { useState, type KeyboardEvent } from "react";
import type { Place } from "@/data/types";

const MAP_WIDTH = 100;
const MAP_HEIGHT = 95;
const MAP_PADDING = 14;
const MIN_PIN_GAP = 16;

type MapBounds = {
  minLatitude: number;
  maxLatitude: number;
  minLongitude: number;
  maxLongitude: number;
};

function boundsFor(places: Place[]): MapBounds {
  const latitudes = places.map((place) => place.latitude);
  const longitudes = places.map((place) => place.longitude);
  const minLatitude = Math.min(...latitudes);
  const maxLatitude = Math.max(...latitudes);
  const minLongitude = Math.min(...longitudes);
  const maxLongitude = Math.max(...longitudes);
  const latitudePad = Math.max((maxLatitude - minLatitude) * 0.18, 0.2);
  const longitudePad = Math.max((maxLongitude - minLongitude) * 0.18, 0.2);

  return {
    minLatitude: minLatitude - latitudePad,
    maxLatitude: maxLatitude + latitudePad,
    minLongitude: minLongitude - longitudePad,
    maxLongitude: maxLongitude + longitudePad,
  };
}

function projectToMap({ latitude, longitude }: Place, bounds: MapBounds) {
  const xRatio = (longitude - bounds.minLongitude) / (bounds.maxLongitude - bounds.minLongitude);
  const yRatio = (bounds.maxLatitude - latitude) / (bounds.maxLatitude - bounds.minLatitude);
  return {
    x: MAP_PADDING + xRatio * (MAP_WIDTH - MAP_PADDING * 2),
    y: MAP_PADDING + yRatio * (MAP_HEIGHT - MAP_PADDING * 2),
  };
}

function clampToMap(value: number, limit: number) {
  return Math.min(limit - MAP_PADDING, Math.max(MAP_PADDING, value));
}

function separatePins(points: { x: number; y: number }[]) {
  const placed = points.map((point) => ({ ...point }));

  for (let pass = 0; pass < 30; pass += 1) {
    for (let index = 0; index < placed.length; index += 1) {
      for (let otherIndex = index + 1; otherIndex < placed.length; otherIndex += 1) {
        const pin = placed[index];
        const otherPin = placed[otherIndex];
        const deltaX = otherPin.x - pin.x;
        const deltaY = otherPin.y - pin.y;
        const distance = Math.hypot(deltaX, deltaY) || 0.01;
        if (distance >= MIN_PIN_GAP) continue;

        const push = (MIN_PIN_GAP - distance) / 2;
        const unitX = deltaX / distance;
        const unitY = deltaY / distance;
        pin.x = clampToMap(pin.x - unitX * push, MAP_WIDTH);
        pin.y = clampToMap(pin.y - unitY * push, MAP_HEIGHT);
        otherPin.x = clampToMap(otherPin.x + unitX * push, MAP_WIDTH);
        otherPin.y = clampToMap(otherPin.y + unitY * push, MAP_HEIGHT);
      }
    }
  }

  return placed;
}

export function TravelMap({ places }: { places: Place[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePlace = places[activeIndex];
  const bounds = boundsFor(places);
  const projected = separatePins(places.map((place) => projectToMap(place, bounds)));
  const pins = places.map((place, index) => ({ place, ...projected[index] }));
  const journeyPath = pins.map(({ x, y }) => `${x},${y}`).join(" ");

  function handlePinKeyDown(event: KeyboardEvent<SVGGElement>, index: number) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setActiveIndex(index);
    }
  }

  return (
    <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="bg-dot-grid max-h-112 w-full rounded-2xl border border-line bg-background"
        role="group"
        aria-label="Map of places I've travelled to"
      >
        <polyline
          points={journeyPath}
          fill="none"
          stroke="var(--coffee)"
          strokeWidth={0.5}
          strokeDasharray="1.5 1.5"
          strokeLinecap="round"
        />
        {pins.map(({ place, x, y }, index) => {
          const isActive = index === activeIndex;
          return (
            <g
              key={place.name}
              role="button"
              tabIndex={0}
              aria-label={`${place.name}: ${place.memory}`}
              aria-pressed={isActive}
              transform={`translate(${x} ${y})`}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onKeyDown={(event) => handlePinKeyDown(event, index)}
              className="outline-none"
            >
              <circle r={5} fill="transparent" />
              <circle
                r={isActive ? 3.2 : 2.2}
                fill={isActive ? "var(--accent)" : "var(--ink)"}
                stroke="var(--background)"
                strokeWidth={0.8}
                className="transition-all duration-200"
              />
              {isActive && (
                <text
                  y={-5}
                  textAnchor="middle"
                  fontSize={4}
                  className="fill-ink font-hand font-semibold"
                  aria-hidden
                >
                  {place.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <div aria-live="polite" className="flex flex-col gap-3">
        <span className="text-6xl" aria-hidden>
          {activePlace.emoji}
        </span>
        <p className="font-display text-3xl font-semibold text-ink">{activePlace.name}</p>
        <p className="text-lg text-muted">{activePlace.memory}</p>
        <p className="font-mono text-xs text-muted">
          {activeIndex + 1} / {places.length} · not to scale, just vibes ✈️
        </p>
      </div>
    </div>
  );
}
