// ✏️ Group your skills however you like. `icon` must be one of the keys in
// components/Skills.tsx (languages, frontend, backend, database, mobile, game, network, security, tools, ai, interests).

export type SkillGroup = {
  title: string;
  icon: "languages" | "frontend" | "backend" | "database" | "mobile" | "game" | "network" | "security" | "tools" | "ai" | "interests";
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: "languages",
    items: ["Python", "Java", "JavaScript", "TypeScript", "C#", "C++", "C"],
  },
  {
    title: "Web",
    icon: "frontend",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion", "Responsive design"],
  },
  {
    title: "Databases",
    icon: "database",
    items: ["SQL", "MySQL", "PostgreSQL", "Supabase", "Row-level security"],
  },
  {
    title: "Backend & Cloud",
    icon: "backend",
    items: ["Next.js Server Actions", "Supabase Auth", "Zod validation", "Email (SMTP)", "Vercel"],
  },
  {
    title: "Tools & Testing",
    icon: "tools",
    items: ["Git", "GitHub", "VS Code", "Vitest", "Unit testing"],
  },
  {
    title: "Game Development",
    icon: "game",
    items: ["Unity 6", "Unity", "Input System", "2D Physics"],
  },
  {
    title: "Networking",
    icon: "network",
    items: ["IPv4/IPv6 addressing", "Subnetting", "Router & switch configuration", "Cisco CLI", "Network troubleshooting"],
  },
  {
    title: "Cybersecurity",
    icon: "security",
    items: ["Security fundamentals", "Risk assessment", "Threat awareness", "Vulnerability management", "Authentication & access control", "Security headers (CSP)"],
  },
  {
    title: "Interests",
    icon: "interests",
    items: ["Game Development", "Web Development", "Advanced Programming Languages", "Databases"],
  },
];
