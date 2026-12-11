import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";
import { GalleryGrid } from "@/components/gallery-grid";
import { designProjects, sections } from "@/lib/content";

const section = sections.find((s) => s.slug === "design")!;

export const metadata: Metadata = {
  title: `${section.title} — jing`,
  description: section.tagline,
};

export default function DesignPage() {
  return (
    <div>
      <SectionHeading title={section.title} tagline={section.tagline} />
      <GalleryGrid projects={designProjects} />
    </div>
  );
}
