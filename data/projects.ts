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
  // ✏️ Add your school or personal projects here (copy the object above).
];

export const categories = Array.from(new Set(projects.map((p) => p.category)));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
