import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";
import { ProjectGrid } from "@/components/project-grid";
import { hobbyProjects, sections } from "@/lib/content";

const section = sections.find((s) => s.slug === "hobbies")!;

export const metadata: Metadata = {
  title: `${section.title} — Jing`,
  description: section.tagline,
};

export default function HobbiesPage() {
  return (
    <div>
      <SectionHeading title={section.title} tagline={section.tagline} />
      <ProjectGrid projects={hobbyProjects} />
    </div>
  );
}
