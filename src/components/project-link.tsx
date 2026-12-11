import Link from "next/link";

import { projectLink, type Project } from "@/lib/content";

/**
 * Wraps a project card in a link to its case study (internal) or its site
 * (new tab). Projects with neither render as a plain block.
 */
export function ProjectLink({
  project,
  className,
  children,
}: {
  project: Project;
  className?: string;
  children: React.ReactNode;
}) {
  const link = projectLink(project);
  if (!link) return <div className={className}>{children}</div>;
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {children}
    </Link>
  );
}

/** Call-to-action text matching where the card goes. */
export function projectCta(project: Project) {
  const link = projectLink(project);
  if (!link) return null;
  return link.external ? "visit site ↗" : "read case study →";
}
