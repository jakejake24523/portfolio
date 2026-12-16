// ✏️ Group your skills however you like. `icon` must be one of the keys in
// components/Skills.tsx (languages, frontend, backend, database, mobile, network, security, tools, ai, interests).

export type SkillGroup = {
  title: string;
  icon: "languages" | "frontend" | "backend" | "database" | "mobile" | "network" | "security" | "tools" | "ai" | "interests";
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: "languages",
    items: ["Python", "Java", "JavaScript", "C#", "C++", "C"],
  },
  {
    title: "Web",
    icon: "frontend",
    items: ["JavaScript", "CSS"],
  },
  {
    title: "Databases",
    icon: "database",
    items: ["SQL", "MySQL"],
  },
  {
    title: "Networking",
    icon: "network",
    items: ["IPv4/IPv6 addressing", "Subnetting", "Router & switch configuration", "Cisco CLI", "Network troubleshooting"],
  },
  {
    title: "Cybersecurity",
    icon: "security",
    items: ["Security fundamentals", "Risk assessment", "Threat awareness", "Vulnerability management"],
  },
  {
    title: "Interests",
    icon: "interests",
    items: ["Game Development", "Web Development", "Advanced Programming Languages", "Databases"],
  },
];
