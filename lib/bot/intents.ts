import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import { skills } from "@/data/skills";
import { experience } from "@/data/experience";
import { certifications } from "@/data/certifications";
import type { BotLink, BotReply } from "./types";

export const DEFAULT_CHIPS = [
  "What are your skills?",
  "What certifications do you have?",
  "Tell me about your education",
  "How can I contact you?",
];

export type IntentId =
  | "greeting"
  | "about"
  | "contact"
  | "links"
  | "resume"
  | "skills"
  | "experience"
  | "certifications"
  | "interests"
  | "projects"
  | "location"
  | "availability"
  | "help"
  | "thanks"
  | "bye";

/**
 * Keyword lists per intent. Multi-word entries match as phrases and count double.
 * The highest-scoring intent wins; ties go to whichever is listed first.
 */
export const INTENT_KEYWORDS: Record<IntentId, string[]> = {
  certifications: ["certification", "certifications", "certificate", "certificates", "certified", "cisco", "networking", "network", "cybersecurity", "security", "credentials", "badges"],
  interests: ["interest", "interests", "interested", "hobby", "hobbies", "passion", "passionate", "game", "games", "gaming", "game development", "enjoy", "fun"],
  availability: ["available", "availability", "open to", "looking for", "freelance", "opportunities", "opportunity", "hiring"],
  resume: ["resume", "cv", "curriculum", "download"],
  contact: ["contact", "email", "mail", "reach", "phone", "call", "message", "touch", "hire", "talk"],
  links: ["github", "linkedin", "facebook", "social", "socials", "links", "link", "profile", "profiles"],
  skills: ["skills", "skill", "stack", "tech stack", "technologies", "technology", "tools", "languages", "language", "frameworks", "know", "good at", "expertise"],
  projects: ["projects", "project", "built", "build", "made", "make", "created", "create", "apps", "app", "portfolio", "work samples", "showcase", "demo"],
  experience: ["experience", "education", "school", "university", "college", "degree", "study", "studying", "thesis", "work", "worked", "internship", "intern", "job", "career"],
  about: ["who are you", "about you", "yourself", "introduce", "background", "who is", "bio", "your name", "name"],
  location: ["where", "location", "based", "live", "from", "city", "country"],
  greeting: ["hi", "hello", "hey", "yo", "good morning", "good afternoon", "good evening", "kumusta", "musta"],
  help: ["help", "what can you", "what can i ask", "options", "menu", "commands"],
  thanks: ["thanks", "thank you", "thank", "ty", "salamat", "appreciate"],
  bye: ["bye", "goodbye", "see you", "later", "paalam"],
};

/** Words that make a question about a specific project's tools rather than the project overview. */
export const PROJECT_TECH_WORDS = ["tools", "tech", "stack", "technologies", "use", "used", "using", "built with", "made with", "language", "languages", "framework"];
export const PROJECT_CODE_WORDS = ["github", "code", "source", "repo", "repository"];
export const PROJECT_LIVE_WORDS = ["live demo", "demo", "live site", "url", "try it", "deployed"];
export const PRONOUNS = ["it", "its", "that", "this", "this project", "that project", "the project"];

// ---------- Reply builders ----------

function socialLinks(): BotLink[] {
  const links: BotLink[] = [];
  if (profile.socials.github) links.push({ label: "GitHub", href: profile.socials.github });
  if (profile.socials.linkedin) links.push({ label: "LinkedIn", href: profile.socials.linkedin });
  if (profile.socials.facebook) links.push({ label: "Facebook", href: profile.socials.facebook });
  return links;
}

function listNames(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export const intentReplies: Record<IntentId, () => BotReply> = {
  greeting: () => ({
    text: `Hi there! 👋 I'm Orbit — I answer on behalf of ${profile.name}. Ask me about projects, skills, experience, or how to get in touch.`,
    chips: DEFAULT_CHIPS,
  }),
  about: () => ({
    text: `${profile.name} — ${profile.roles[0]} based in ${profile.location}.\n\n${profile.bio.join("\n\n")}`,
    chips: ["What are your skills?", "What certifications do you have?", "Download your resume"],
  }),
  contact: () => ({
    text: `The best way to reach me is by email: ${profile.email}${profile.phone ? `\nPhone: ${profile.phone}` : ""}\n\nYou can also connect here:`,
    links: [{ label: "Send an email", href: `mailto:${profile.email}` }, ...socialLinks()],
    chips: ["Download your resume", "Are you available for work?"],
  }),
  links: () => ({
    text: socialLinks().length ? "Here are my profiles:" : `I don't have public profiles linked yet — the best way to reach me is ${profile.email}.`,
    links: socialLinks().length ? socialLinks() : [{ label: "Send an email", href: `mailto:${profile.email}` }],
    chips: ["What projects have you built?", "How can I contact you?"],
  }),
  resume: () => ({
    text: "Sure! Here's my resume / CV:",
    resume: true,
    chips: ["What's your experience?", "How can I contact you?"],
  }),
  skills: () => ({
    text:
      "Here's my toolkit:\n\n" +
      skills.map((g) => `• ${g.title}: ${g.items.join(", ")}`).join("\n") +
      "\n\nAsk me about any of them, like “what did you build with Next.js?”",
    chips: ["What certifications do you have?", "What projects have you built?"],
  }),
  experience: () => ({
    text:
      "My journey so far:\n\n" +
      experience.map((e) => `• ${e.title} — ${e.org} (${e.period})\n  ${e.description}`).join("\n\n"),
    chips: ["What certifications do you have?", "Download your resume"],
  }),
  interests: () => {
    const items = skills.find((g) => g.icon === "interests")?.items ?? [];
    return {
      text: items.length
        ? `I'm especially interested in ${listNames(items.map((i) => i.toLowerCase()))}.`
        : "Ask me about my skills or certifications!",
      chips: ["What are your skills?", "What projects have you built?"],
    };
  },
  certifications: () => ({
    text:
      `I have ${certifications.length} certifications:\n\n` +
      certifications.map((c) => `• ${c.title} — ${c.issuer} (${c.date})\n  ${c.topics.join(", ")}`).join("\n\n"),
    chips: ["What are your skills?", "Download your resume"],
  }),
  projects: () => {
    const featured = projects.filter((p) => p.featured);
    const shown = featured.length ? featured : projects.slice(0, 3);
    return {
      text:
        projects.length === 1
          ? `So far I've featured one project here: ${projects[0].title}. More are on the way!`
          : `I've built ${projects.length} projects so far: ${listNames(projects.map((p) => p.title))}. Here are the highlights — ask about any of them by name!`,
      projects: shown.map((p) => p.slug),
      chips: projects.slice(0, 3).map((p) => `Tell me about ${p.title}`),
    };
  },
  location: () => ({
    text: `I'm based in ${profile.location}. ${profile.availability}`,
    chips: ["How can I contact you?"],
  }),
  availability: () => ({
    text: `${profile.availability} Feel free to reach out at ${profile.email}.`,
    links: [{ label: "Send an email", href: `mailto:${profile.email}` }],
    resume: true,
  }),
  help: () => ({
    text: "I can tell you about:\n• Projects (try a project name)\n• Skills & tools (e.g. “do you know Python?”)\n• Education & certifications\n• Resume, contact info & social links",
    chips: DEFAULT_CHIPS,
  }),
  thanks: () => ({
    text: "You're welcome! Anything else you'd like to know? 🚀",
    chips: DEFAULT_CHIPS,
  }),
  bye: () => ({
    text: `Thanks for visiting! If you'd like to talk, email ${profile.email}. 👋`,
    links: [{ label: "Send an email", href: `mailto:${profile.email}` }],
  }),
};

export function projectOverview(p: Project): BotReply {
  return {
    text: `${p.title} (${p.year}) — ${p.summary}\n\nMy role: ${p.role}.\nBuilt with ${listNames(p.tech)}.`,
    projects: [p.slug],
    chips: ["What tools did it use?", "Where's the source code?", "What projects have you built?"],
  };
}

export function projectTech(p: Project): BotReply {
  return {
    text: `${p.title} was built with ${listNames(p.tech)}.\n\nHighlights:\n${p.highlights.map((h) => `• ${h}`).join("\n")}`,
    chips: ["Where's the source code?", "What's your tech stack?"],
  };
}

export function projectLinks(p: Project): BotReply {
  const links: BotLink[] = [];
  if (p.github) links.push({ label: "Source code", href: p.github });
  if (p.live) links.push({ label: "Live demo", href: p.live });
  links.push({ label: "Case study", href: `/projects/${p.slug}` });
  return {
    text:
      p.github || p.live
        ? `Here are the links for ${p.title}:`
        : `${p.title} isn't public yet, but you can read the full case study:`,
    links,
    chips: ["What tools did it use?", "What projects have you built?"],
  };
}

export function techReply(tech: string, matching: Project[]): BotReply {
  if (matching.length === 0) {
    return {
      text: `${tech} is part of my toolkit, though it isn't featured in a listed project yet.`,
      chips: ["What's your tech stack?", "What projects have you built?"],
    };
  }
  return {
    text: `I've used ${tech} in ${matching.length} project${matching.length > 1 ? "s" : ""}: ${listNames(matching.map((p) => p.title))}.`,
    projects: matching.map((p) => p.slug),
    chips: matching.slice(0, 2).map((p) => `Tell me about ${p.title}`),
  };
}

export function fallbackReply(): BotReply {
  return {
    text: `Hmm, I'm a simple assistant and didn't quite catch that. 🤔 Try one of the questions below — or email me directly.`,
    links: [{ label: "Send an email", href: `mailto:${profile.email}` }],
    chips: DEFAULT_CHIPS,
  };
}
