import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";
import { ProjectGrid } from "@/components/project-grid";
import { hobbyProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hobbies",
  description: "clothing pieces, keyboards, and other really random stuff.",
};

export default function HobbiesPage() {
  return (
    <div>
      <SectionHeading
        title="Hobbies"
        tagline="clothing pieces, keyboards, and other really random stuff."
      />
      <ProjectGrid projects={hobbyProjects} />
    </div>
  );
}
