export type Section = {
  slug: "work" | "design" | "play" | "about";
  title: string;
  tagline?: string;
};

export const sections: Section[] = [
  {
    slug: "work",
    title: "work",
    tagline: "Things I've built — apps, tools, and experiments.",
  },
  {
    slug: "design",
    title: "design",
    tagline: "Graphic design work, brand marks, and visual studies.",
  },
  {
    slug: "play",
    title: "play",
    tagline: "Fashion pieces and custom keyboards I make for fun.",
  },
  {
    slug: "about",
    title: "about",
  },
];

/** What I did on a project. Drives the role tags and the /work filter. */
export type Role = "full stack" | "product" | "design" | "mobile";

export const roleFilters: Role[] = ["full stack", "product", "design"];

export type ProjectImage = {
  /** Path under public/, e.g. "/projects/lifeskill-software.jpg". */
  src: string;
  alt: string;
};

export type Project = {
  title: string;
  description: string;
  /** Tech stack. */
  tags: string[];
  roles?: Role[];
  /** External link: live site or repo. */
  href?: string;
  year?: string;
  /** Card image. Featured projects without one show a tinted placeholder. */
  image?: ProjectImage;
  /** Slug of a case study in `caseStudies`; the card links to /work/<slug>. */
  caseStudy?: string;
  /** Shown in "selected work" on the homepage and as a case study row on /work. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "lol.xd",
    description: "An analytics tool for League of Legends.",
    tags: ["League of Legends", "Analytics"],
    roles: ["product", "design", "full stack"],
    href: "https://github.com/jingsnx/lol.xd",
    year: "2026",
    image: {
      src: "/projects/lol-xd.jpg",
      alt: "The lol.xd tier list page: a Patch 26.24 tier list with role filters and a table of champions with tier, win, pick and ban rates.",
    },
    caseStudy: "lol-xd",
    featured: true,
  },
  {
    title: "My Behavior Bridge",
    description:
      "A real-time behavior tracking and analytics platform purpose-built for special education classrooms.",
    tags: ["React Native", "Expo", "Apollo Client", "GraphQL", "Redis", "MongoDb", "ArcJet", "Clerk", "PostHog", "TypeScript"],
    roles: ["full stack", "mobile"],
    year: "2026",
    featured: true,
  },
  {
    title: "LifeSkill Software",
    description:
      "Website with games for teaching life skills to students with autism and other developmental disabilities.",
    tags: ["Next.js", "Clerk", "TypeScript", "Tailwind CSS"],
    roles: ["full stack", "design"],
    href: "https://play.lifeskills.software/",
    year: "2025",
    image: {
      src: "/projects/lifeskill-software.jpg",
      alt: "The LifeSkill Software games page: a grid of game cards such as Making Cents 2, Math Rocket and Morning Routine.",
    },
    featured: true,
  },
  {
    title: "Jing's Portfolio",
    description:
      "This portfolio site, built with Next.js and TypeScript, showcases my coding projects, design work, and hobby builds.",
    tags: ["Next.js", "Three.js", "Motion", "shadcn/ui", "TypeScript"],
    year: "2026",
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
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const archiveProjects = projects.filter((p) => !p.featured);

/** Where a project card links: its case study, else its external link. */
export function projectLink(project: Project) {
  if (project.caseStudy) return { href: `/work/${project.caseStudy}`, external: false };
  if (project.href) return { href: project.href, external: true };
  return null;
}

export const designProjects: Project[] = [];

export const playProjects: Project[] = [];

/** Sections with something to show. Empty ones stay out of the nav and homepage. */
export function hasContent(slug: Section["slug"]) {
  if (slug === "design") return designProjects.length > 0;
  if (slug === "play") return playProjects.length > 0;
  return true;
}

export type CaseStudySection = {
  heading: string;
  /** Each string renders as its own paragraph. */
  body: string[];
  /** Optional screenshots, shown after the paragraphs. Files live in public/. */
  images?: CaseStudyImage[];
};

export type CaseStudyImage = {
  /** Path under public/, e.g. "/case-studies/lol-xd/tier-rows-after.png". */
  src: string;
  alt: string;
  caption?: string;
};

export type CaseStudyLink = {
  label: string;
  href: string;
};

export type CaseStudy = {
  /** URL segment: /work/<slug> */
  slug: string;
  title: string;
  /** One or two sentences shown on the card and as the page lede. */
  summary: string;
  role: string;
  timeline: string;
  year: string;
  team?: string;
  tags: string[];
  /** Headline results, e.g. { value: "+18%", label: "D7 retention" }. */
  metrics?: { value: string; label: string }[];
  /** External links shown under the tags, e.g. the Figma file or the live site. */
  links?: CaseStudyLink[];
  /** Typical flow: Context → Problem → Research → Decisions → Outcome → Reflection. */
  sections: CaseStudySection[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "lol-xd",
    title: "lol.xd",
    summary:
      "Tier list sites bury the basics under every stat imaginable. lol.xd is a minimal tier list that gets players to the stats they need between loading screens and deaths.",
    role: "Solo designer & developer",
    timeline: "Nov 2026 – present",
    year: "2026",
    tags: ["Product Design", "UX", "Figma", "Next.js", "TypeScript", "Tailwind CSS"],
    links: [
      {
        label: "View the Figma file",
        href: "https://www.figma.com/design/uzWmLbSVARfb7zzhxBjXKD/lol.xd?node-id=2-2",
      },
    ],
    sections: [
      {
        heading: "Problem",
        body: [
          "I came up with lol.xd because I found it difficult to search through cluttered stats pages in the short windows I had, between loading screens and deaths. Even looking up a champion's basic stats or build took longer than it should.",
        ],
      },
      {
        heading: "Research",
        body: [
          "Existing sites like Lolalytics have every statistic out there, but the layout is poor, and you have to scroll just to get to the build.",
          "OP.GG is very bloated because it hosts stats for multiple games, and it also takes a bit of scrolling and searching to get to the right stats and builds.",
        ],
      },
      {
        heading: "Decisions",
        body: [
          "At first I considered building a modular dashboard straight off the bat, so everyone could pick the stats they want. I decided it would be best to start with a minimal statistics site instead, so I could become familiar with the data pipelines first.",
          "For the role filter I used the lane icons. They're very recognizable to League players, because it's how lanes are selected in the party screen before queuing.",
          "I kept the colors muted so the important details pop out more, and extra details don't divert attention.",
          "Later I went back to the background, because it felt a little too light for a conventional dark mode, and made it much darker. My long-term goal is to have dark, light, and high contrast themes, with at least AA contrast.",
          "I was slowly building up the filters, but after messing with some real data it seemed right to add rank and region sooner rather than later. I made custom dropdowns for them to keep the appearance consistent throughout the app.",
          "I show the match count under the table to give players a sense of how reliable the stats are. A win rate based on 10,000 matches is more reliable than one based on 1,000.",
          "Later I added a games column to every row too. My project isn't on the same scale as the larger sites, so I wanted to give players a sense of how accurate each champion's pool of games is. I think it makes the other numbers easier to trust.",
          "I wanted to move everything off my own computer before I launch the site. The crawler now runs on Kubernetes as a cron job that adds new data and removes outdated data every night, and the site reads its stats from Neon, a hosted Postgres database.",
        ],
        images: [
          {
            src: "/case-studies/lol-xd/tier-list-games-column.png",
            alt: "The lol.xd tier list filtered to top lane, Emerald and above, in North America. Irelia, Olaf and Akali are the first three rows, all S tier, with columns for win, pick and ban rates, number of games and role.",
            caption: "The tier list with the new games column",
          },
        ],
      },
      {
        heading: "Outcome",
        body: [
          "I built the site with placeholder stats first because I wanted to know how it would feel to use. It now runs on real match data that updates every night. North America and Korea have stats for every rank, while EU West and EU Nordic & East are still missing some.",
          "I think it's looking better overall, and the current layout makes the information easier to digest, but it will most likely change.",
          "Next is the tier ranking. The current formula is a placeholder, because I wanted to start collecting data first. A true ranking isn't so simple, since a lot of factors influence a champion's strength, like the meta of each region and how they do into other meta champions.",
        ],
      },
      {
        heading: "Reflection",
        body: [
          "Since the site is purely for displaying stats, I think building the UI first was okay. Mapping out how I wanted it to function, and how intuitive it felt to use, let me decide what types of data to display and how to display them.",
          "Bringing in real data made me realize the scale of the data behind popular sites like Lolalytics and OP.GG. I didn't imagine how many matches it takes to reach proper accuracy.",
          "This was my first time using Kubernetes for a project, and it was a cool learning experience.",
        ],
      },
    ],
  },
];
