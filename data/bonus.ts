import type { NowPlayingTrack, Place, Polaroid } from "./types";

export const polaroids: Polaroid[] = [
  {
    image: {
      src: "/profile_pic.jpeg",
      alt: "Akshata smiling at a café table with a slice of pizza",
    },
    caption: "hi, it's me 👋",
  },
  {
    image: {
      src: "/playingguitar_pic.jpeg",
      alt: "Akshata playing an acoustic guitar in a music store",
    },
    caption: "learning guitar, slowly",
  },
  {
    image: { src: "/coffee_pic.jpeg", alt: "A Coffee picture" },
    caption: "fuel: strong coffee",
  },
];

export const aboutFacts: string[] = [
  "Based in Mumbai, happiest near the sea",
  "Started in Java, fell for TypeScript",
  "Will refactor your CSS for fun",
  "Coffee first, code second",
  "Beginner guitarist",
  "I once fixed a production bug from a train in Mumbai local.",
];

export const nowPlaying: NowPlayingTrack = {
  title: "Sunflower",
  artist: "Post Malone & Swae Lee",
  note: "on loop while debugging",
  spotifyTrackId: "3KkXRkHbMCARz0aVfEt68P",
};

export const places: Place[] = [
  {
    name: "Mumbai",
    emoji: "🌊",
    memory: "Home. Marine Drive at sunset fixes every bug.",
    latitude: 19.07,
    longitude: 72.88,
  },
  {
    name: "Goa",
    emoji: "🏖️",
    memory: "Beach mornings, sunset vibes and too much bebinca.",
    latitude: 15.3,
    longitude: 74.12,
  },
  {
    name: "Bangalore",
    emoji: "🌿",
    memory: "Cafe hopping, startup vibes and unexpected rain.",
    latitude: 12.97,
    longitude: 77.59,
  },
  {
    name: "Alibaug",
    emoji: "⛵",
    memory: "Coastal escapes, sandy beaches and peaceful sunsets.",
    latitude: 18.64,
    longitude: 72.87,
  },
  {
    name: "Mussoorie",
    emoji: "🏔️",
    memory: "Mall Road fog and a hill-station morning.",
    latitude: 30.46,
    longitude: 78.07,
  },
  {
    name: "Chopta",
    emoji: "🌲",
    memory: "Trekked through the meadows and pine trees.",
    latitude: 30.49,
    longitude: 79.04,
  },
  {
    name: "Auli",
    emoji: "❄️",
    memory: "Snow, ski slopes and a view that didn't fit in one photo.",
    latitude: 30.53,
    longitude: 79.57,
  },
  {
    name: "Rishikesh",
    emoji: "🛶",
    memory: "River rafting and evening aarti by the Ganga.",
    latitude: 30.09,
    longitude: 78.27,
  },
];
