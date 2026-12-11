import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/lib/content";

/** Compact list of smaller projects: year, name, stack and link. */
export function ArchiveList({ projects }: { projects: Project[] }) {
  const sorted = [...projects].sort((a, b) => (b.year ?? "").localeCompare(a.year ?? ""));

  return (
    <ul className="border-b border-foreground/10">
      {sorted.map((project) => {
        const row = (
          <>
            <span className="font-mono text-sm text-muted-foreground">{project.year}</span>
            <span className="font-medium">{project.title}</span>
            <span className="hidden font-mono text-sm text-muted-foreground sm:block">
              {project.tags.slice(0, 2).join(" · ")}
            </span>
            <span className="flex justify-end">
              {project.href ? (
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              ) : null}
            </span>
          </>
        );
        const grid =
          "grid grid-cols-[3.5rem_minmax(0,1fr)_1.5rem] items-center gap-4 border-t border-foreground/10 py-4 sm:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.2fr)_1.5rem]";

        return (
          <li key={project.title}>
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className={`group ${grid} transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
              >
                {row}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <div className={grid}>{row}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
