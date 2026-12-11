import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { KeycapHero } from "@/components/keycap-hero";
import { sections } from "@/lib/content";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16">
      {/* Hero */}
      <section className="flex flex-col items-center pt-2 pb-8 text-center">
        {/* The keycaps spell "jing"; the sr-only text keeps the heading complete. */}
        <div className="flex w-full flex-col items-center gap-1 md:flex-row md:justify-center md:gap-2">
          <h1 className="font-heading text-7xl font-semibold tracking-tight md:text-[84px]">
            hi, i&apos;m<span className="sr-only"> jing</span>
          </h1>
          <KeycapHero className="h-36 w-full max-w-[440px] shrink-0 md:h-48 md:w-[520px] md:max-w-none" />
        </div>
        <p className="mt-4 max-w-4xl font-heading text-2xl text-muted-foreground md:text-[34px] md:leading-tight">
          software, design, and a few things i do on the side.
        </p>
      </section>

      {/* Section directory */}
      <section>
        <h2 className="sr-only">Sections</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sections.map((section) => (
            <Link
              key={section.slug}
              href={`/${section.slug}`}
              className="group rounded-xl bg-card p-6 transition-colors hover:bg-[color-mix(in_oklch,var(--card),var(--foreground)_6%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-nav text-xl font-semibold">{section.title}</h3>
                <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </div>
              {section.tagline ? (
                <p className="mt-2 font-mono text-sm text-muted-foreground">{section.tagline}</p>
              ) : null}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
