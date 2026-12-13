"use client";

import { useEffect, useState } from "react";

const FILL_MS = 300; // bar runs to the end once loaded
const FADE_MS = 500; // then the cover fades out

/**
 * A full-screen cover with a thin progress line. The line creeps toward 90%
 * while loading, finishes when `done` turns true, then the cover fades away.
 */
export function LineLoader({
  done,
  onReveal,
  onGone,
}: {
  done: boolean;
  /** The cover has started fading: the page is coming into view. */
  onReveal?: () => void;
  /** The cover has finished fading and is no longer rendered. */
  onGone?: () => void;
}) {
  const [progress, setProgress] = useState(0.08);
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);

  // Creep toward 90%, slowing as it gets closer.
  useEffect(() => {
    if (done) return;
    const id = window.setInterval(
      () => setProgress((p) => p + (0.9 - p) * 0.08),
      120,
    );
    return () => window.clearInterval(id);
  }, [done]);

  useEffect(() => {
    if (!done) return;
    const fade = window.setTimeout(() => {
      setFading(true);
      onReveal?.();
    }, FILL_MS);
    const end = window.setTimeout(() => {
      setGone(true);
      onGone?.();
    }, FILL_MS + FADE_MS);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(end);
    };
    // Callbacks are fire-once notifications; only `done` drives this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  // Keep the page underneath from scrolling while it's covered.
  useEffect(() => {
    if (gone) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [gone]);

  if (gone) return null;

  const shown = done ? 1 : progress;

  return (
    <div
      data-line-loader
      className="fixed inset-0 z-[60] flex items-center justify-center bg-background transition-opacity ease-out motion-reduce:transition-none"
      style={{ opacity: fading ? 0 : 1, transitionDuration: `${FADE_MS}ms` }}
    >
      {/* Without JavaScript nothing would lift the cover, so hide it. */}
      <noscript>
        <style>{"[data-line-loader]{display:none}"}</style>
      </noscript>
      <div
        role="progressbar"
        aria-label="loading"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(shown * 100)}
        className="h-px w-40 overflow-hidden bg-foreground/10"
      >
        <div
          className="h-full w-full origin-left bg-foreground transition-transform ease-out motion-reduce:transition-none"
          style={{
            transform: `scaleX(${shown})`,
            transitionDuration: `${done ? FILL_MS : 200}ms`,
          }}
        />
      </div>
    </div>
  );
}
