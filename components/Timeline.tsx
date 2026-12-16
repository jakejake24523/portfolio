import { Briefcase, FlaskConical, GraduationCap, Tent } from "lucide-react";
import { experience, type Experience } from "@/data/experience";
import Section from "./Section";

const ICONS: Record<Experience["type"], typeof Briefcase> = {
  education: GraduationCap,
  work: Briefcase,
  research: FlaskConical,
  activity: Tent,
};

export default function Timeline() {
  return (
    <Section id="experience" eyebrow="Journey" title="Education & activities">
      <ol className="relative ml-4 border-l border-transparent [border-image:linear-gradient(to_bottom,var(--aurora-teal),var(--aurora-violet),var(--aurora-magenta))_1]">
        {experience.map((item) => {
          const Icon = ICONS[item.type];
          return (
            <li key={item.title + item.period} className="relative pb-10 pl-10 last:pb-0">
              <span className="absolute top-0 -left-[18px] grid size-9 place-items-center rounded-full border border-violet/50 bg-space-2 text-teal shadow-[0_0_20px_-2px_rgba(139,92,246,0.7)]">
                <Icon className="size-4" />
              </span>
              <div className="glass glow-hover rounded-3xl p-6">
                <p className="text-xs tracking-widest text-teal uppercase">{item.period}</p>
                <h3 className="mt-1 font-display text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted">{item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
