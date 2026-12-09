"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [hasCopied, setHasCopied] = useState(false);

  useEffect(() => {
    if (!hasCopied) return;
    const timeoutId = window.setTimeout(() => setHasCopied(false), 2200);
    return () => window.clearTimeout(timeoutId);
  }, [hasCopied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setHasCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex min-w-0 items-center gap-1.5">
      <a href={`mailto:${email}`} className="truncate underline decoration-line underline-offset-4 hover:decoration-ink">
        {email}
      </a>
      <button
        type="button"
        onClick={copyEmail}
        aria-label={hasCopied ? "Email copied" : "Copy email address"}
        className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-muted hover:bg-surface hover:text-ink"
      >
        {hasCopied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      </button>
      {hasCopied ? (
        <p role="status" className="shrink-0 font-hand text-base text-sage">
          copied
        </p>
      ) : null}
    </div>
  );
}
