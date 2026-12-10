import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { CaseStudyLinks } from "@/components/case-study-links";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { caseStudies } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) return {};
  return { title: `${study.title} — Jing`, description: study.summary };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) notFound();

  const facts = [
    { label: "Role", value: study.role },
    { label: "Timeline", value: study.timeline },
    { label: "Year", value: study.year },
    ...(study.team ? [{ label: "Team", value: study.team }] : []),
  ];

  return (
    <article className="max-w-3xl">
      <Link
        href="/product"
        className="inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        All case studies
      </Link>

      <header className="mt-8">
        <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          {study.title}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">{study.summary}</p>

        <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
                {f.label}
              </dt>
              <dd className="mt-1 text-sm font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>

        {study.links?.length ? <CaseStudyLinks links={study.links} /> : null}
      </header>

      {study.metrics?.length ? (
        <section aria-label="Results" className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {study.metrics.map((m) => (
            <div key={m.label} className="rounded-xl bg-card p-5 ring-1 ring-foreground/10">
              <p className="font-heading text-3xl font-semibold">{m.value}</p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">{m.label}</p>
            </div>
          ))}
        </section>
      ) : null}

      <Separator className="my-12" />

      <div className="flex flex-col gap-12">
        {study.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-heading text-2xl font-semibold tracking-tight">
              {section.heading}
            </h2>
            <div className="mt-4 flex flex-col gap-4 leading-relaxed text-muted-foreground">
              {section.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            {section.images?.length ? (
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {section.images.map((image) => (
                  <figure key={image.src} className={section.images!.length === 1 ? "sm:col-span-2" : undefined}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={1600}
                      height={1000}
                      sizes="(min-width: 640px) 768px, 100vw"
                      className="h-auto w-full rounded-xl ring-1 ring-foreground/10"
                    />
                    {image.caption ? (
                      <figcaption className="mt-2 font-mono text-xs text-muted-foreground">
                        {image.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            ) : null}
          </section>
        ))}
      </div>
    </article>
  );
}
