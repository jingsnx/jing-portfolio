"use client";

// Decorative aurora background: blurred gradient blobs that idle-float and
// drift toward wherever the user clicks (parallax). Fixed behind all content,
// click-through, and paused for reduced-motion users.
import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

import { cn } from "@/lib/utils";

function Blob({
  sx,
  sy,
  depth,
  position,
  visual,
}: {
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  depth: number;
  /** Position + size utilities on the transformed wrapper. */
  position: string;
  /** Color + float animation on the inner blob. */
  visual: string;
}) {
  // Parallax: each blob shifts by a different magnitude toward the click.
  const x = useTransform(sx, (v) => v * depth);
  const y = useTransform(sy, (v) => v * depth);

  return (
    <motion.div className={cn("absolute", position)} style={{ x, y }}>
      <div className={cn("size-full rounded-full blur-3xl", visual)} />
    </motion.div>
  );
}

export function AnimatedBackground() {
  // Click position, normalized to roughly -0.5..0.5 from the viewport center.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 50, damping: 14 });
  const sy = useSpring(py, { stiffness: 50, damping: 14 });

  useEffect(() => {
    function onPointerDown(e: PointerEvent) {
      px.set(e.clientX / window.innerWidth - 0.5);
      py.set(e.clientY / window.innerHeight - 0.5);
    }
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [px, py]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <Blob
        sx={sx}
        sy={sy}
        depth={160}
        position="-top-40 -left-40 size-[40rem]"
        visual="bg-violet-500/20 motion-safe:animate-[float_20s_ease-in-out_infinite] dark:bg-violet-500/30"
      />
      <Blob
        sx={sx}
        sy={sy}
        depth={-120}
        position="top-1/3 -right-40 size-[35rem]"
        visual="bg-sky-500/15 motion-safe:animate-[float_26s_ease-in-out_infinite_reverse] dark:bg-sky-500/25"
      />
      <Blob
        sx={sx}
        sy={sy}
        depth={100}
        position="-bottom-40 left-1/4 size-[38rem]"
        visual="bg-fuchsia-500/15 motion-safe:animate-[float_23s_ease-in-out_infinite] dark:bg-fuchsia-500/25"
      />
    </div>
  );
}
