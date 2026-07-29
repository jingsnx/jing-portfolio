"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/lib/content";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const inner = (
    <Card className="h-full transition-colors hover:border-foreground/30">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-lg">{project.title}</CardTitle>
          {project.href ? (
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          ) : null}
        </div>
        {project.year ? (
          <span className="font-mono text-xs text-muted-foreground">{project.year}</span>
        ) : null}
      </CardHeader>
      <CardContent className="flex-1">
        <CardDescription>{project.description}</CardDescription>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </CardFooter>
    </Card>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
    >
      {project.href ? (
        <Link
          href={project.href}
          target={project.href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          className="block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {inner}
        </Link>
      ) : (
        inner
      )}
    </motion.div>
  );
}
