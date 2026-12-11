/**
 * Combined résumé for the about page, merged from the SWE and PM résumés in
 * the jing-resume repo. Bullets keep the résumés' wording; where the two
 * versions differ, the fuller one is used.
 */

export type ResumeEntry = {
  title: string;
  org: string;
  location?: string;
  dates: string;
  /** What kind of work this was, shown as tags. */
  focus: ("engineering" | "product")[];
  bullets: string[];
};

export type ResumeProject = {
  name: string;
  context: string;
  stack: string;
  href?: string;
  bullets: string[];
};

export const contact = [
  { label: "email", value: "jingsngo@gmail.com", href: "mailto:jingsngo@gmail.com" },
  { label: "github", value: "github.com/jingsnx", href: "https://github.com/jingsnx" },
  { label: "linkedin", value: "linkedin.com/in/jing-ngo", href: "https://www.linkedin.com/in/jing-ngo/" },
];

export const experience: ResumeEntry[] = [
  {
    title: "Software Engineer",
    org: "Quanticore LLC",
    dates: "Jan 2026 – Present",
    focus: ["engineering", "product"],
    bullets: [
      "Designed and built a dynamic form builder with scalable GraphQL schemas and MongoDB data models, core to an MVP launching across multiple schools.",
      "Architected the product's end-to-end analytics pipeline in PostHog, defining a structured event taxonomy and building funnels and dashboards that surfaced engagement and drop-off across student workflows.",
      "Built reusable React Native components in TypeScript and integrated GraphQL APIs for a consistent mobile experience across student management features.",
    ],
  },
  {
    title: "Software Engineer Intern",
    org: "Tern Computer",
    location: "New York, NY",
    dates: "May 2025 – Aug 2025",
    focus: ["engineering"],
    bullets: [
      "Shipped a paid newsletter subscription system with multi-tier plan selection, built on NestJS and Authorize.net with credit card validation and error recovery.",
      "Built responsive Next.js pages with Tailwind CSS for investor-facing product demos, improving cross-device compatibility across customer-facing workflows.",
    ],
  },
  {
    title: "Product Manager",
    org: "Oregon Road '83",
    location: "Hoboken, NJ",
    dates: "Oct 2023 – Sep 2024",
    focus: ["product"],
    bullets: [
      "Owned the product roadmap and served as primary liaison between programmers, artists, and writers to align on scope and maintain a cohesive product vision.",
      "Translated stakeholder requirements into user stories and sprint tasks in Jira, prioritizing the backlog to keep a cross-functional team delivering on schedule.",
    ],
  },
];

export const resumeProjects: ResumeProject[] = [
  {
    name: "Life Skills Software",
    context: "Accessible learning platform for students with special needs",
    stack: "React, Clerk, AI, Accessibility",
    href: "https://play.lifeskills.software/",
    bullets: [
      "Redesigned a web platform of educational life-skills games for students with special needs, applying accessibility standards to improve usability across the platform.",
      "Built a user management system with Clerk and React to manage student accounts and track progress across games.",
      "Integrated an AI workflow that generates personalized game recommendations for each student.",
    ],
  },
  {
    name: "Somethings Mentorship — Grounding Exercises",
    context: "Peer-mentorship mental health app",
    stack: "React Native, Expo, Reanimated, expo-haptics",
    bullets: [
      "Developed reusable React Native components for interactive grounding exercises, shipped to several hundred users of a peer-mentorship mental health app to help them manage anxiety.",
      "Synchronized haptic feedback with Reanimated animations using expo-haptics.",
    ],
  },
  {
    name: "NUKEMAP React",
    context: "Educational nuclear weapons effects simulator",
    stack: "React, JavaScript",
    bullets: [
      "Migrated the frontend of NUKEMAP from static HTML to a component-based React application to improve maintainability and scalability.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "product",
    items: ["Roadmapping", "Backlog Prioritization", "User Stories", "Sprint Planning", "Stakeholder Management", "Accessibility"],
  },
  { group: "analytics", items: ["PostHog (Event Taxonomy, Funnels, Dashboards)"] },
  { group: "languages", items: ["TypeScript", "JavaScript", "Java", "Python", "C/C++", "HTML/CSS"] },
  {
    group: "frameworks & libraries",
    items: ["React", "React Native", "Next.js", "NestJS", "Expo", "Reanimated", "Tailwind CSS"],
  },
  { group: "data & APIs", items: ["GraphQL", "MongoDB", "PostgreSQL", "Redis"] },
  { group: "tools", items: ["Git", "Jest", "PostHog", "Clerk", "Figma", "Jira", "Claude Code", "Cursor"] },
];

export type EducationEntry = {
  school: string;
  location: string;
  degree: string;
  gpa?: string;
  date: string;
  coursework?: string[];
};

export const education: EducationEntry[] = [
  {
    school: "Baruch College, Zicklin School of Business",
    location: "New York, NY",
    degree: "Master of Science in Marketing; Marketing Analytics Concentration",
    date: "Jan 2027 – May 2028 (expected)",
  },
  {
    school: "Stevens Institute of Technology",
    location: "Hoboken, NJ",
    degree: "Bachelor of Science in Computer Science",
    gpa: "3.6",
    date: "Dec 2025",
    coursework: [
      "Algorithms",
      "Data Structures",
      "Operating Systems",
      "Computer Architecture",
      "Concurrent Programming",
      "Principles of Programming Languages",
      "Web Programming",
      "Deep Learning",
    ],
  },
];
