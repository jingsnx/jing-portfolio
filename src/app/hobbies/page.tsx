import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";
import { ProjectGrid } from "@/components/project-grid";
import { Separator } from "@/components/ui/separator";
import { fashionPieces, keyboards, sections } from "@/lib/content";

const section = sections.find((s) => s.slug === "hobbies")!;

export const metadata: Metadata = {
  title: `${section.title} — Jing`,
  description: section.tagline,
};

export default function HobbiesPage() {
  return (
    <div>
      <SectionHeading title={section.title} tagline={section.tagline} />

      <section className="mb-14">
        <h2 className="mb-6 font-heading text-2xl font-semibold tracking-tight">
          Fashion
        </h2>
        <ProjectGrid projects={fashionPieces} />
      </section>

      <Separator className="my-12" />

      <section>
        <h2 className="mb-6 font-heading text-2xl font-semibold tracking-tight">
          Keyboards
        </h2>
        <ProjectGrid projects={keyboards} />
      </section>
    </div>
  );
}
