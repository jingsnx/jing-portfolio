// Central content model for the portfolio.
// Add new work by appending to these arrays — the pages render from them.

export type Section = {
  slug: "code" | "design" | "hobbies";
  title: string;
  tagline: string;
};

export const sections: Section[] = [
  {
    slug: "code",
    title: "Code",
    tagline: "Things I've built — apps, tools, and experiments.",
  },
  {
    slug: "design",
    title: "Design",
    tagline: "Graphic design work, brand marks, and visual studies.",
  },
  {
    slug: "hobbies",
    title: "Hobbies",
    tagline: "Fashion pieces and custom keyboards I make for fun.",
  },
];

export type Project = {
  title: string;
  description: string;
  /** Short tags rendered as badges. */
  tags: string[];
  /** Optional external link (repo, live site, gallery). */
  href?: string;
  /** Optional year for ordering / context. */
  year?: string;
};

export const codeProjects: Project[] = [
  {
    title: "Placeholder Project",
    description:
      "Replace me. A one-to-two sentence summary of what the project does and why it's interesting.",
    tags: ["Next.js", "TypeScript"],
    year: "2026",
  },
];

export const designProjects: Project[] = [
  {
    title: "Placeholder Design",
    description:
      "Replace me. A poster, logo, or brand study — describe the brief and the outcome.",
    tags: ["Poster", "Branding"],
    year: "2026",
  },
];

// Hobbies are split into two sub-collections.
export const fashionPieces: Project[] = [
  {
    title: "Placeholder Piece",
    description:
      "Replace me. A garment you designed or sewed — fabric, silhouette, inspiration.",
    tags: ["Sewing", "Outerwear"],
    year: "2026",
  },
];

export const keyboards: Project[] = [
  {
    title: "Placeholder Build",
    description:
      "Replace me. A keyboard build — case, switches, keycaps, and what makes it feel good.",
    tags: ["65%", "Custom"],
    year: "2026",
  },
];
