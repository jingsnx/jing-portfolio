"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { CaseStudy } from "@/lib/content";

export function CaseStudyCard({ study, index = 0 }: { study: CaseStudy; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
    >
      <Link
        href={`/product/${study.slug}`}
        className="group block rounded-xl bg-card p-6 ring-1 ring-foreground/10 transition-colors hover:bg-[color-mix(in_oklch,var(--card),var(--foreground)_6%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-muted-foreground">
              {study.role} · {study.timeline} · {study.year}
            </p>
            <h2 className="mt-2 font-heading text-xl font-semibold tracking-tight sm:text-2xl">
              {study.title}
            </h2>
          </div>
          <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
        </div>

        <p className="mt-3 max-w-3xl text-muted-foreground">{study.summary}</p>

        {study.metrics?.length ? (
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
            {study.metrics.map((m) => (
              <div key={m.label}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="font-heading text-2xl font-semibold">{m.value}</dd>
                <dd className="font-mono text-xs text-muted-foreground">{m.label}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </Link>
    </motion.div>
  );
}
