import { projects, getProject, type Project } from "@/data/projects";
import { skills } from "@/data/skills";
import { hasPhrase, normalize } from "./normalize";
import {
  INTENT_KEYWORDS,
  PRONOUNS,
  PROJECT_CODE_WORDS,
  PROJECT_LIVE_WORDS,
  PROJECT_TECH_WORDS,
  fallbackReply,
  intentReplies,
  projectLinks,
  projectOverview,
  projectTech,
  techReply,
  type IntentId,
} from "./intents";
import type { BotContext, BotReply } from "./types";

// ---------- Entities built from the data files ----------

type Entity<T> = { phrase: string; value: T };

const intentWords = new Set(Object.values(INTENT_KEYWORDS).flat().map(normalize));

const projectEntities: Entity<Project>[] = projects.flatMap((p) =>
  [p.title, p.slug.replace(/-/g, " "), ...(p.keywords ?? [])].map((phrase) => ({
    phrase: normalize(phrase),
    value: p,
  })),
);

const allTech = Array.from(new Set([...skills.filter((g) => g.icon !== "interests").flatMap((g) => g.items), ...projects.flatMap((p) => p.tech)]));

// Skip tech that doubles as an intent keyword (e.g. "GitHub" should mean "show me your links").
const techEntities: Entity<string>[] = allTech
  .map((t) => ({ phrase: normalize(t), value: t }))
  .filter((e) => !intentWords.has(e.phrase));

// ---------- Typo correction ----------

const STOPWORDS = new Set(
  "the a an and or of to in on for with is are was were be been do does did done have has had what whats which who whom how why when can could would should will your you youre yours my me i im we our us they them their there here this that these those it its about tell show give please any some just also more much very really".split(
    " ",
  ),
);

const vocabulary = Array.from(
  new Set(
    [
      ...intentWords,
      ...projectEntities.map((e) => e.phrase),
      ...techEntities.map((e) => e.phrase),
      ...PROJECT_TECH_WORDS,
      ...PROJECT_CODE_WORDS,
      ...PROJECT_LIVE_WORDS,
    ].flatMap((phrase) => phrase.split(" ")),
  ),
).filter((w) => w.length >= 3);

const vocabSet = new Set(vocabulary);

// Real typos usually hit a neighbouring key ("reacr" → "react"). Swapping in a far-away key
// usually makes a different real word ("hiking" vs "hiring"), so that costs 2 instead of 1.
const KEY_ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
const keyPos = new Map<string, [number, number]>();
KEY_ROWS.forEach((row, r) => [...row].forEach((ch, c) => keyPos.set(ch, [r, c + r * 0.5])));

function substitutionCost(x: string, y: string): number {
  if (x === y) return 0;
  const p = keyPos.get(x);
  const q = keyPos.get(y);
  return p && q && Math.abs(p[0] - q[0]) <= 1 && Math.abs(p[1] - q[1]) <= 1 ? 1 : 2;
}

/** Edit distance counting insertions, deletions, substitutions and swapped neighbours (transpositions). */
function editDistance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = substitutionCost(a[i - 1], b[j - 1]);
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

/**
 * Replaces unknown words with the closest known word, so "projcts" → "projects" and "raect" → "react".
 * Words under 5 letters are left alone: too many real words are one edit from a keyword
 * ("like" → "live", "cool" → "tool").
 */
function correctTypos(text: string): string {
  return text
    .split(" ")
    .map((word) => {
      if (word.length < 5 || STOPWORDS.has(word) || vocabSet.has(word)) return word;
      const maxDistance = word.length >= 7 ? 2 : 1;
      let best = word;
      let bestDistance = maxDistance + 1;
      for (const candidate of vocabulary) {
        if (Math.abs(candidate.length - word.length) > maxDistance) continue;
        const distance = editDistance(word, candidate);
        if (distance < bestDistance) {
          best = candidate;
          bestDistance = distance;
        }
      }
      return best;
    })
    .join(" ");
}

// ---------- Matching ----------

/** Longest matching phrase wins, so "react native" beats "react". */
function findEntity<T>(text: string, entities: Entity<T>[]): T | undefined {
  let best: Entity<T> | undefined;
  for (const e of entities) {
    if (hasPhrase(text, e.phrase) && (!best || e.phrase.length > best.phrase.length)) best = e;
  }
  return best?.value;
}

function bestIntent(text: string): IntentId | undefined {
  let best: IntentId | undefined;
  let bestScore = 0;
  for (const [id, keywords] of Object.entries(INTENT_KEYWORDS) as [IntentId, string[]][]) {
    const score = keywords.reduce(
      (sum, kw) => sum + (hasPhrase(text, kw) ? (kw.includes(" ") ? 2 : 1) : 0),
      0,
    );
    if (score > bestScore) {
      best = id;
      bestScore = score;
    }
  }
  return best;
}

const mentionsAny = (text: string, words: string[]) => words.some((w) => hasPhrase(text, w));

function replyForProject(p: Project, text: string): BotReply {
  if (mentionsAny(text, PROJECT_CODE_WORDS)) return projectLinks(p);
  if (mentionsAny(text, PROJECT_TECH_WORDS)) return projectTech(p);
  if (mentionsAny(text, PROJECT_LIVE_WORDS)) return projectLinks(p);
  return projectOverview(p);
}

/**
 * The chatbot's brain. Pure function: same input + context → same reply.
 * To upgrade to a real AI later, replace this with a call to an API route.
 */
export function getReply(input: string, context: BotContext): { reply: BotReply; context: BotContext } {
  const text = correctTypos(normalize(input));
  if (!text) return { reply: intentReplies.help(), context };

  // 1. A project named explicitly
  const project = findEntity(text, projectEntities);
  if (project) return { reply: replyForProject(project, text), context: { lastProject: project.slug } };

  // 2. A technology ("what did you build with React?")
  const tech = findEntity(text, techEntities);
  if (tech) {
    const matching = projects.filter((p) => p.tech.some((t) => normalize(t) === normalize(tech)));
    return { reply: techReply(tech, matching), context };
  }

  // 3. A follow-up about the last project ("what tools did it use?", "where's the source code?")
  const last = context.lastProject ? getProject(context.lastProject) : undefined;
  if (last) {
    const refersBack = mentionsAny(text, PRONOUNS);
    const asksLinks = mentionsAny(text, PROJECT_CODE_WORDS) || mentionsAny(text, PROJECT_LIVE_WORDS);
    const asksTech = mentionsAny(text, PROJECT_TECH_WORDS);
    if ((refersBack && (asksLinks || asksTech)) || (asksLinks && !hasPhrase(text, "your"))) {
      return { reply: replyForProject(last, text), context };
    }
  }

  // 4. A general topic
  const intent = bestIntent(text);
  if (intent) return { reply: intentReplies[intent](), context };

  return { reply: fallbackReply(), context };
}
