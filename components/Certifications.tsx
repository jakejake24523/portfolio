import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/data/certifications";
import Section from "./Section";

export default function Certifications() {
  return (
    <Section id="certifications" eyebrow="Credentials" title="Certifications">
      <ul className="grid gap-5 md:grid-cols-2">
        {certifications.map((c) => (
          <li key={c.title} className="glass glow-hover flex flex-col gap-4 rounded-3xl p-6">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-teal/30 to-violet/30 text-teal">
                <Award className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs tracking-widest text-teal uppercase">
                  {c.issuer} · {c.date}
                </p>
                <h3 className="mt-1 font-display text-lg leading-snug font-semibold">{c.title}</h3>
              </div>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {c.topics.map((t) => (
                <li key={t} className="rounded-full border border-line bg-white/5 px-2.5 py-0.5 text-xs text-muted">
                  {t}
                </li>
              ))}
            </ul>
            {c.url && (
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex w-fit items-center gap-1.5 text-sm text-teal hover:underline"
              >
                Verify credential <ExternalLink className="size-3.5" />
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
