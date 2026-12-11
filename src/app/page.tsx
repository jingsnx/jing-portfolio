import Link from "next/link";

import { FeaturedCard } from "@/components/featured-card";
import { GalleryGrid } from "@/components/gallery-grid";
import { KeycapHero } from "@/components/keycap-hero";
import { Reveal } from "@/components/reveal";
import { designProjects, featuredProjects, hasContent, playProjects } from "@/lib/content";

function SectionHeader({
  id,
  title,
  href,
  more,
}: {
  id: string;
  title: string;
  href: string;
  more: string;
}) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-4">
      <h2 id={id} className="font-heading text-3xl font-semibold tracking-tight">
        {title}
      </h2>
      <Link href={href} className="text-[15px] text-primary transition-colors hover:text-foreground">
        {more} →
      </Link>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col gap-24">
      {/* Hero */}
      <section className="flex flex-col items-center pt-2 text-center">
        {/* The keycaps spell "jing"; the sr-only text keeps the heading complete. */}
        <div className="flex w-full flex-col items-center gap-1 md:flex-row md:justify-center md:gap-2">
          <h1 className="font-heading text-7xl font-semibold tracking-tight md:text-[84px]">
            hi, i&apos;m<span className="sr-only"> jing</span>
          </h1>
          <KeycapHero className="h-36 w-full max-w-[440px] shrink-0 md:h-48 md:w-[520px] md:max-w-none" />
        </div>
        <p className="mt-4 font-mono text-sm text-muted-foreground md:text-base">
          full stack · product · graphic design
        </p>
      </section>

      <section aria-labelledby="selected-work">
        <SectionHeader id="selected-work" title="selected work" href="/work" more="all work" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.title} index={i} className="h-full">
              <FeaturedCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      {hasContent("design") ? (
        <section aria-labelledby="design">
          <SectionHeader id="design" title="design" href="/design" more="gallery" />
          <GalleryGrid projects={designProjects.slice(0, 4)} />
        </section>
      ) : null}

      {hasContent("play") ? (
        <section aria-labelledby="play">
          <SectionHeader id="play" title="play" href="/play" more="side quests" />
          <GalleryGrid projects={playProjects.slice(0, 4)} />
        </section>
      ) : null}
    </div>
  );
}
