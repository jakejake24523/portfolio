import { profile } from "@/data/profile";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title="A little about who I am">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="glass gradient-border space-y-5 rounded-3xl p-8 text-base leading-relaxed text-muted sm:text-lg">
          {profile.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="grid grid-cols-3 gap-4 lg:grid-cols-1">
          {profile.stats.map((s) => (
            <li key={s.label} className="glass glow-hover flex flex-col justify-center rounded-3xl p-5 text-center lg:flex-row lg:items-center lg:justify-start lg:gap-5 lg:text-left">
              <span className="font-display text-3xl font-bold text-aurora sm:text-4xl">{s.value}</span>
              <span className="mt-1 text-xs text-muted sm:text-sm lg:mt-0">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
