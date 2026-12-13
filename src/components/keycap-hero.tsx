"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { LineLoader } from "@/components/line-loader";

const KeycapScene = dynamic(() => import("@/components/keycap-scene"), {
  ssr: false,
});

// If WebGL fails or stalls, show the page anyway after this long.
const GIVE_UP_MS = 8000;

// Once the keycaps have loaded, coming back to the home page skips the loader.
let loadedOnce = false;

export function KeycapHero({ className }: { className?: string }) {
  const [skipLoader] = useState(loadedOnce);
  const [ready, setReady] = useState(loadedOnce);
  const [revealed, setRevealed] = useState(loadedOnce);

  useEffect(() => {
    if (ready) return;
    const id = window.setTimeout(() => setReady(true), GIVE_UP_MS);
    return () => window.clearTimeout(id);
  }, [ready]);

  return (
    <>
      {skipLoader ? null : (
        <LineLoader
          done={ready}
          onReveal={() => setRevealed(true)}
          onGone={() => (loadedOnce = true)}
        />
      )}
      <div aria-hidden className={className}>
        <KeycapScene onReady={() => setReady(true)} playIntro={revealed} />
      </div>
    </>
  );
}
