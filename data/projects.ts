// ✏️ Add one object per project. The Projects section, the case-study pages
// (/projects/[slug]) and the chatbot all update automatically.

export type Project = {
  slug: string; // used in the URL, lowercase-with-dashes
  title: string;
  summary: string; // one sentence for cards
  category: string; // used by the filter chips
  tech: string[];
  year: string;
  role: string;
  image?: string; // e.g. "/projects/my-app.png" (put the file in public/projects)
  github?: string;
  live?: string;
  featured?: boolean;
  problem: string;
  solution: string;
  highlights: string[];
  keywords?: string[]; // extra words visitors might use to ask the chatbot about it
};

export const projects: Project[] = [
  {
    slug: "orbit-portfolio",
    title: "Orbit Portfolio",
    summary:
      "This website — a dark, space-themed portfolio with an on-page assistant that answers questions about me.",
    category: "Web App",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    year: "2026",
    role: "Designer & developer",
    image: "/projects/orbit-portfolio.png",
    featured: true,
    problem:
      "I wanted a portfolio that stands out to recruiters but is still fast, accessible, and easy to update.",
    solution:
      "A data-driven Next.js site: every section and the chatbot read from simple TypeScript files, with animated aurora visuals that respect reduced-motion settings.",
    highlights: [
      "Scripted chatbot with typo-tolerant matching that runs fully in the browser",
      "Constellation view for browsing projects",
      "Statically generated case-study pages",
    ],
    keywords: ["this website", "this site", "chatbot", "portfolio website"],
  },
  {
    slug: "cyber-quiz-arena",
    title: "Cyber Quiz Arena",
    summary:
      "A cybersecurity quiz game with shuffled rounds, instant explanations and saved best scores.",
    category: "Web App",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    year: "2026",
    role: "Designer & developer",
    image: "/projects/cyber-quiz-arena.png",
    github: "https://github.com/jakejake24523/cyber-quiz-arena",
    live: "https://cyber-quiz-arena.vercel.app",
    featured: true,
    problem:
      "Security awareness training is often dry, so people click through it without remembering the lessons.",
    solution:
      "A fast, game-style quiz on phishing, passwords and network security. Every answer is explained right away, and rounds are reshuffled so replaying still tests real knowledge.",
    highlights: [
      "24 questions across 3 categories, with questions and answers shuffled every round",
      "Instant right/wrong feedback with an explanation for every question",
      "Best score per category saved in the browser",
      "Question data checked at build time, so a broken question can't ship",
    ],
    keywords: ["quiz", "cybersecurity quiz", "security game", "phishing quiz", "cyber quiz"],
  },
  {
    slug: "accounting-information-system",
    title: "Accounting Information System",
    summary:
      "A web app that keeps the books of a small mini-donut business: record a sale once and the journal, ledger and statements update themselves.",
    category: "Web App",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vitest"],
    year: "2026",
    role: "Designer & developer",
    image: "/projects/accounting-information-system.png",
    featured: true,
    problem:
      "The business kept its records in a spreadsheet, typing the same numbers into the sales, expenses, daily income and capital sheets by hand. Totals drifted and profit was hard to trust.",
    solution:
      "A web app where each sale, purchase, expense or withdrawal is entered once. It posts a balanced journal entry automatically and updates the ledger, trial balance, daily income statement and financial statements, with ingredient costing driving the cost of goods sold.",
    highlights: [
      "Full accounting cycle automated: journal, ledger, trial balance, income statement, owner's equity and balance sheet",
      "Ingredient costing and inventory, so every sale records its cost of goods sold",
      "Append-only books: mistakes are voided with a reversing entry, never deleted",
      "Admin and owner roles enforced by Postgres row-level security, with an activity log",
      "Email-confirmed sign-up, password reset, verified recovery email and optional 2-step login",
      "Money stored in whole centavos; 140+ tests, including database tests against a real Postgres",
    ],
    keywords: [
      "accounting",
      "accounting information system",
      "ais",
      "bookkeeping",
      "donut",
      "mini donut",
      "financial statements",
      "supabase",
    ],
  },
  {
    slug: "bastion-3d",
    title: "Bastion 3D",
    summary:
      "A top-down 3D survival game in Unity: defend your outpost against waves of monsters that get tougher every stage.",
    category: "Game",
    tech: ["Unity 6", "C#"],
    year: "2026",
    role: "Designer & developer",
    image: "/projects/bastion-3d.png",
    github: "https://github.com/jakejake24523/bastion-3d",
    live: "https://github.com/jakejake24523/bastion-3d/releases",
    featured: true,
    problem:
      "I wanted to build a complete game loop, not just a prototype: something that stays challenging over many stages and rewards smart upgrades, while running smoothly on ordinary PCs.",
    solution:
      "A Windows survival game made in Unity with C#. The player defends a bunker, earns coins from each kill and spends them on weapons, turrets, soldiers and building upgrades between stages. Monster health and damage follow a tuned formula per stage and difficulty, and a spawn budget keeps the scene light.",
    highlights: [
      "Five modes (Easy to Extreme, plus Endless), each with its own saved best stage",
      "Seven enemy types, including a Titan boss every fifth stage, with health that scales every stage",
      "Upgrades for three weapons, turrets, allied soldiers and four base facilities",
      "Five enterable buildings with NPC events, a waypoint tracker and a minimap",
      "All 3D units and buildings assembled from meshes in code, supporting Built-In and URP pipelines",
    ],
    keywords: ["game", "unity", "c#", "bastion", "survival game", "3d game", "tower defense", "shooter"],
  },
  // ✏️ Add your school or personal projects here (copy the object above).
];

export const categories = Array.from(new Set(projects.map((p) => p.category)));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
