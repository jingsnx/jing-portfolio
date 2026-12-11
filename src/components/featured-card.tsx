import { ProjectImage } from "@/components/project-image";
import { ProjectLink } from "@/components/project-link";
import { RoleTags } from "@/components/role-tags";
import type { Project } from "@/lib/content";

/** Homepage "selected work" card: screenshot, title, one line and roles. */
export function FeaturedCard({ project }: { project: Project }) {
  return (
    <ProjectLink
      project={project}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10 transition-colors hover:bg-[color-mix(in_oklch,var(--card),var(--foreground)_4%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ProjectImage
        project={project}
        sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
        className="aspect-[4/3]"
      />
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-heading text-xl font-semibold tracking-tight">{project.title}</h3>
          {project.year ? (
            <span className="font-mono text-xs text-muted-foreground">{project.year}</span>
          ) : null}
        </div>
        <p className="flex-1 text-[15px] leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <RoleTags roles={project.roles} />
      </div>
    </ProjectLink>
  );
}
