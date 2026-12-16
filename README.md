# Orbit — Space / Aurora Portfolio

A dark, futuristic portfolio built with Next.js, Tailwind CSS and Framer Motion, featuring **Ask Orbit** — a free, scripted chatbot next to the avatar that answers visitor questions about projects, skills, experience and contact info.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Make it yours

All content lives in `data/` — the website **and** the chatbot read from these files, so you only edit in one place.

| File | What to change |
| --- | --- |
| `data/profile.ts` | Name, initials, roles, bio, location, email, socials, stats, avatar, resume |
| `data/projects.ts` | One object per project (shows in grid, constellation, `/projects/<slug>` page, and chatbot) |
| `data/skills.ts` | Skill groups |
| `data/experience.ts` | Timeline (education, thesis, internships, jobs) |

Files to add to `public/`:

- `public/avatar.png` → then set `avatar: "/avatar.png"` in `data/profile.ts`
- `public/resume.pdf` → your CV (used by every "Download CV" button)
- `public/projects/<name>.png` → project screenshots, then set `image: "/projects/<name>.png"`

### Adding a project

Copy one of the objects in `data/projects.ts`, give it a unique `slug`, and fill in the fields. Add `keywords` with words visitors might use to ask about it (e.g. `["thesis", "capstone"]`). That's it — the chatbot learns it automatically.

## How the chatbot works

`lib/bot/` — no AI, no API key, no cost. It runs entirely in the browser.

1. `normalize.ts` lowercases and strips punctuation ("Next.js" → "nextjs").
2. `matcher.ts` fixes small typos ("projcts" → "projects"), then checks, in order: a project name → a technology → a follow-up about the last project ("what tools did it use?") → a general topic (contact, skills, resume…) → a polite fallback.
3. `intents.ts` holds the keywords for each topic and builds the replies from `data/`.

To tweak what the bot understands, add words to `INTENT_KEYWORDS` in `lib/bot/intents.ts`.

**Upgrading to real AI later:** `getReply()` in `lib/bot/matcher.ts` is the only function the chat UI calls. Replace it with a call to an API route that uses an LLM and the UI keeps working.

## Deploy (free)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), import the repo, click **Deploy**.
3. You get a `your-project.vercel.app` URL (custom domains are optional).
