import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";
import { ProjectGrid } from "@/components/project-grid";
import { designProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Design",
  description: "graphic design is my passion",
};

export default function DesignPage() {
  return (
    <div>
      <SectionHeading title="Design" tagline="graphic design is my passion" />
      <ProjectGrid projects={designProjects} />
    </div>
  );
}
