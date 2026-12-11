import type { Metadata } from "next";

import { ArchiveList } from "@/components/archive-list";
import { SectionHeading } from "@/components/section-heading";
import { WorkFilter } from "@/components/work-filter";
import { archiveProjects, featuredProjects, sections } from "@/lib/content";

const section = sections.find((s) => s.slug === "work")!;

export const metadata: Metadata = {
  title: `${section.title} — jing`,
  description: section.tagline,
};

export default function WorkPage() {
  return (
    <div className="flex flex-col gap-20">
      <div>
        <SectionHeading title={section.title} tagline={section.tagline} />
        <WorkFilter projects={featuredProjects} />
      </div>

      {archiveProjects.length ? (
        <section aria-labelledby="archive">
          <h2 id="archive" className="font-heading text-2xl font-semibold tracking-tight">
            archive
          </h2>
          <p className="mt-2 mb-6 text-muted-foreground">Smaller builds and experiments.</p>
          <ArchiveList projects={archiveProjects} />
        </section>
      ) : null}
    </div>
  );
}
