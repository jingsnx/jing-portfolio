import type { Metadata } from "next";

import { GalleryGrid } from "@/components/gallery-grid";
import { SectionHeading } from "@/components/section-heading";
import { playProjects, sections } from "@/lib/content";

const section = sections.find((s) => s.slug === "play")!;

export const metadata: Metadata = {
  title: `${section.title} — jing`,
  description: section.tagline,
};

export default function PlayPage() {
  return (
    <div>
      <SectionHeading title={section.title} tagline={section.tagline} />
      <GalleryGrid projects={playProjects} />
    </div>
  );
}
