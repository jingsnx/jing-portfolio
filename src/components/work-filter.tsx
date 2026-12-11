"use client";

import { useState } from "react";

import { CaseStudyRow } from "@/components/case-study-row";
import { cn } from "@/lib/utils";
import { roleFilters, type Project, type Role } from "@/lib/content";

/** Role filter pills over the featured case studies on /work. */
export function WorkFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Role | null>(null);
  const shown = active ? projects.filter((p) => p.roles?.includes(active)) : projects;
  const options: { label: string; value: Role | null }[] = [
    { label: "all", value: null },
    ...roleFilters.map((r) => ({ label: r, value: r })),
  ];

  return (
    <div>
      <div role="group" aria-label="Filter by role" className="mb-8 flex flex-wrap gap-2.5">
        {options.map((o) => {
          const on = o.value === active;
          return (
            <button
              key={o.label}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(o.value)}
              className={cn(
                "min-h-11 rounded-full px-5 text-[15px] ring-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                on
                  ? "bg-foreground text-background ring-foreground"
                  : "ring-foreground/20 hover:bg-foreground/5",
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-6" aria-live="polite">
        {shown.map((project) => (
          <CaseStudyRow key={project.title} project={project} />
        ))}
        {shown.length === 0 ? (
          <p className="text-muted-foreground">No featured projects with that role yet.</p>
        ) : null}
      </div>
    </div>
  );
}
