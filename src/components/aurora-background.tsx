"use client";

import dynamic from "next/dynamic";

import type { AuroraSceneProps } from "@/components/aurora-scene";

const AuroraScene = dynamic(() => import("@/components/aurora-scene"), {
  ssr: false,
});

export function AuroraBackground(props: AuroraSceneProps) {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <AuroraScene {...props} />
    </div>
  );
}
