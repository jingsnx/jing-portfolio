import { ProjectImage } from "@/components/project-image";
import { ProjectLink } from "@/components/project-link";
import type { Project } from "@/lib/content";

/** Square image tiles for the design and play pages. */
export function GalleryGrid({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return <p className="text-muted-foreground">Nothing here yet — check back soon.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {projects.map((project) => (
        <ProjectLink
          key={project.title}
          project={project}
          className="group flex flex-col gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ProjectImage
            project={project}
            sizes="(min-width: 768px) 25vw, 50vw"
            className="aspect-square rounded-2xl"
          />
          <span className="text-sm font-medium">{project.title}</span>
        </ProjectLink>
      ))}
    </div>
  );
}
