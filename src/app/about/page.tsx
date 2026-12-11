import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import {
  contact,
  education,
  experience,
  resumeProjects,
  skills,
} from "@/lib/resume";

export const metadata: Metadata = {
  title: "about — jing",
  description:
    "Software engineering and product experience, projects, skills and education.",
};

/** A résumé section: label on the left on desktop, content on the right. */
function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="grid grid-cols-1 gap-4 border-t border-foreground/10 pt-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10"
    >
      <h2 id={id} className="font-heading text-xl font-semibold tracking-tight">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 leading-relaxed text-muted-foreground marker:text-foreground/30">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-8">
        {/* Served unoptimized so it comes straight from /about/portrait.jpg,
            which carries the noimageindex header set in next.config.ts. */}
        <Image
          src="/about/portrait.jpg"
          alt="jing"
          width={600}
          height={600}
          unoptimized
          priority
          className="w-32 shrink-0 rounded-2xl object-cover md:w-40"
        />
        <div>
          <h1 className="font-heading text-5xl font-semibold tracking-tight md:text-6xl">
            jing ngo
          </h1>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
            {contact.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="text-muted-foreground underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
                >
                  {c.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <Section id="experience" title="experience">
        <div className="flex flex-col gap-10">
          {experience.map((job) => (
            <article key={`${job.org}-${job.title}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold">
                  {job.title}{" "}
                  <span className="font-normal text-muted-foreground">
                    · {job.org}
                  </span>
                </h3>
                <p className="font-mono text-sm text-muted-foreground">
                  {job.dates}
                </p>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {job.focus.map((f) => (
                  <span
                    key={f}
                    className="rounded-full bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                  >
                    {f}
                  </span>
                ))}
                {job.location ? (
                  <span className="font-mono text-xs text-muted-foreground">
                    {job.location}
                  </span>
                ) : null}
              </div>
              <Bullets items={job.bullets} />
            </article>
          ))}
        </div>
      </Section>

      <Section id="projects" title="projects">
        <div className="flex flex-col gap-10">
          {resumeProjects.map((project) => (
            <article key={project.name}>
              <h3 className="text-lg font-semibold">
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-primary"
                  >
                    {project.name}
                    <ArrowUpRight
                      className="size-4 text-muted-foreground"
                      aria-hidden
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              <p className="mt-1 text-muted-foreground">{project.context}</p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {project.stack}
              </p>
              <Bullets items={project.bullets} />
            </article>
          ))}
        </div>
      </Section>

      <Section id="skills" title="skills">
        <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-[180px_minmax(0,1fr)]">
          {skills.map((s) => (
            <div key={s.group} className="contents">
              <dt className="font-mono text-sm text-muted-foreground">
                {s.group}
              </dt>
              <dd className="-mt-3 leading-relaxed sm:mt-0">
                {s.items.join(" · ")}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" title="education">
        <div className="flex flex-col gap-8">
          {education.map((ed) => (
            <article key={ed.school}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold">{ed.school}</h3>
                <p className="font-mono text-sm text-muted-foreground">
                  {ed.date}
                </p>
              </div>
              <p className="mt-1 text-muted-foreground">
                {[ed.degree, ed.gpa ? `GPA ${ed.gpa}` : null, ed.location]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              {ed.coursework?.length ? (
                <p className="mt-3 leading-relaxed">
                  <span className="font-mono text-sm text-muted-foreground">
                    coursework{" "}
                  </span>
                  {ed.coursework.join(" · ")}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
