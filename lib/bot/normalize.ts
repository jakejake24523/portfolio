/**
 * Lowercases and strips punctuation so "Next.js", "nextjs" and "next js?" compare equal.
 * Applied to both visitor input and data (project titles, tech names).
 */
export function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/c\+\+/g, "cpp")
    .replace(/c#/g, "csharp")
    .replace(/\.(js|ts)\b/g, "$1")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\b(next|node|nuxt) js\b/g, "$1js") // "next js" → "nextjs"
    .trim();
}

/** True if `phrase` appears in `text` as whole word(s). Both must already be normalized. */
export function hasPhrase(text: string, phrase: string): boolean {
  return phrase.length > 0 && ` ${text} `.includes(` ${phrase} `);
}
