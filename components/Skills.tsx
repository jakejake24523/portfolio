import { Brain, CodeXml, Database, Gamepad2, Joystick, Monitor, Network, Server, ShieldCheck, Smartphone, Wrench } from "lucide-react";
import { skills, type SkillGroup } from "@/data/skills";
import Section from "./Section";

const ICONS: Record<SkillGroup["icon"], typeof Monitor> = {
  languages: CodeXml,
  frontend: Monitor,
  backend: Server,
  database: Database,
  mobile: Smartphone,
  game: Joystick,
  ai: Brain,
  tools: Wrench,
  network: Network,
  security: ShieldCheck,
  interests: Gamepad2,
};

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="Skills & technologies">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => {
          const Icon = ICONS[group.icon];
          return (
            <li key={group.title} className="glass glow-hover rounded-3xl p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-teal/30 to-violet/30 text-teal">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-display text-lg font-semibold">{group.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full border border-line bg-white/5 px-3 py-1 text-sm text-ink/85">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
