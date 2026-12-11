import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { sections } from "@/lib/content";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16">
      {/* Hero */}
      <section className="pt-16 pb-8">
        <p className="font-mono text-sm font-medium tracking-wide text-muted-foreground">Hi, I&apos;m Jing</p>
        <h1 className="mt-4 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          Software, design, and a few things I do on the side.
        </h1>
        <p className="font-mono mt-5 max-w-3xl text-md text-muted-foreground">
          A portfolio of my coding projects, graphic design work, and hobby builds.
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
