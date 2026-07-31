import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";
import { ProjectGrid } from "@/components/project-grid";
import { codeProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Code",
  description: "some things i've built",
};

export default function CodePage() {
  return (
    <div>
      <SectionHeading title="Code" tagline="some things i've built" />
      <ProjectGrid projects={codeProjects} />
    </div>
  );
}
