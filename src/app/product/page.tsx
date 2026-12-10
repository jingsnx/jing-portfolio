import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";
import { CaseStudyCard } from "@/components/case-study-card";
import { caseStudies, sections } from "@/lib/content";

const section = sections.find((s) => s.slug === "product")!;

export const metadata: Metadata = {
  title: `${section.title} — Jing`,
  description: section.tagline,
};

export default function ProductPage() {
  return (
    <div>
      <SectionHeading title={section.title} tagline={section.tagline} />
      {caseStudies.length === 0 ? (
        <p className="text-sm text-muted-foreground">Nothing here yet — check back soon.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {caseStudies.map((study, i) => (
            <CaseStudyCard key={study.slug} study={study} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
