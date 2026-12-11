import Image from "next/image";

import { cn } from "@/lib/utils";
import type { Project } from "@/lib/content";

/** A project's screenshot, or an "image coming soon" placeholder until one is added. */
export function ProjectImage({
  project,
  sizes,
  className,
}: {
  project: Project;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-secondary", className)}>
      {project.image ? (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-full items-center justify-center font-mono text-sm text-muted-foreground"
        >
          image coming soon :(
        </div>
      )}
    </div>
  );
}
