"use client";

import dynamic from "next/dynamic";

const KeycapScene = dynamic(() => import("@/components/keycap-scene"), {
  ssr: false,
});

export function KeycapHero({ className }: { className?: string }) {
  return (
    <div aria-hidden className={className}>
      <KeycapScene />
    </div>
  );
}
