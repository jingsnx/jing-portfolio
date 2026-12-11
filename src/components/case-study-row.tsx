import { ProjectImage } from "@/components/project-image";
import { ProjectLink, projectCta } from "@/components/project-link";
import { RoleTags } from "@/components/role-tags";
import { caseStudies, type Project } from "@/lib/content";

/** /work row: a large screenshot beside the project's summary and roles. */
export function CaseStudyRow({ project }: { project: Project }) {
  const study = caseStudies.find((s) => s.slug === project.caseStudy);
  const meta = [study ? "case study" : null, project.year, study?.role.toLowerCase()]
    .filter(Boolean)
    .join(" · ");
  const cta = projectCta(project);

  return (
    <ProjectLink
      project={project}
      className="group grid grid-cols-1 items-center gap-6 rounded-3xl bg-card p-4 ring-1 ring-foreground/10 transition-colors hover:bg-[color-mix(in_oklch,var(--card),var(--foreground)_4%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-5 md:grid-cols-2 md:gap-8"
    >
      <ProjectImage
        project={project}
        sizes="(min-width: 768px) 480px, 100vw"
        className="aspect-[16/10] rounded-xl"
      />
      <div className="flex flex-col gap-3 pb-2 md:pr-4 md:pb-0">
        {meta ? <p className="font-mono text-xs text-muted-foreground">{meta}</p> : null}
        <h2 className="font-heading text-3xl font-semibold tracking-tight">{project.title}</h2>
        <p className="leading-relaxed text-muted-foreground">
          {study?.summary ?? project.description}
        </p>
        <RoleTags roles={project.roles} />
        {cta ? (
          <span className="mt-1 inline-block w-fit font-medium text-primary transition-transform group-hover:translate-x-1">
            {cta}
          </span>
        ) : null}
      </div>
    </ProjectLink>
  );
}
