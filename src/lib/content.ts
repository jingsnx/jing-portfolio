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
  tags: string[];
  href?: string;
  year?: string;
};

export const codeProjects: Project[] = [
  {
    title: "My Behavior Bridge",
    description:
      "A real-time behavior tracking and analytics platform purpose-built for special education classrooms.",
    tags: ["React Native", "Expo", "Apollo Client", "GraphQL", "Redis", "MongoDb", "ArcJet", "Clerk", "PostHog", "TypeScript"],
    year: "2026",
  },
  {
    title: "Jing's Portfolio",
    description:
      "This portfolio site, built with Next.js and TypeScript, showcases my coding projects, design work, and hobby builds.",
    tags: ["Next.js", "Three.js", "Motion", "shadcn/ui", "TypeScript"],
    year: "2026",
  },
  {
    title: "LifeSkill Software",
    description:
      "Website with games for teaching life skills to students with autism and other developmental disabilities.",
    tags: ["Next.js", "Clerk", "TypeScript", "Tailwind CSS"],
    href: "https://play.lifeskills.software/",
    year: "2025",
  },
  {
    title: "Grounding Exercises",
    description:
      "Interactive web app with grounding exercises to help users manage anxiety and stress while in a crisis state.",
    tags: ["React Native", "Expo", "TypeScript"],
    year: "2025",
  },
  {
    title: "Hubba",
    description:
      "Central platform for gaming content creators to manage their communities, content, and monetization.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    href: "https://github.com/jingsnx/hubba",
    year: "2024",
  },
  {
    title: "Oregon Road '83",
    description:
      "A video game that simulates the aftermath of nuclear war.",
    tags: ["JavaScript"],
    year: "2024",
  },
  {
    title: "Nukemap React",
    description:
      "Just a React version of Nukemap, a web app that simulates the effects of nuclear detonations on a map.",
    tags: ["React", "TypeScript"],
    year: "2023",
  }
];

export const designProjects: Project[] = [
];

export const hobbyProjects: Project[] = [
  
];
