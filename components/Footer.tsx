import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

// Cache Components forbids reading the clock during prerender, so cache the year at build time.
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-line px-4 py-8 text-sm text-muted sm:px-6">
      <p>
        © {await currentYear()} {profile.name}. Built with Next.js & stardust.
      </p>
      <a href="#top" className="glass glow-hover inline-flex items-center gap-2 rounded-full px-4 py-2 hover:text-ink">
        Back to top <ArrowUp className="size-4" />
      </a>
    </footer>
  );
}
