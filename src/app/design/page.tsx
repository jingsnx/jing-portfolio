import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";
import { ProjectGrid } from "@/components/project-grid";
import { designProjects, sections } from "@/lib/content";

const section = sections.find((s) => s.slug === "design")!;

export const metadata: Metadata = {
  title: `${section.title} — Jing`,
  description: section.tagline,
};

export default function DesignPage() {
  return (
    <div>
      <SectionHeading title={section.title} tagline={section.tagline} />
      <ProjectGrid projects={designProjects} />
    </div>
  );
}
