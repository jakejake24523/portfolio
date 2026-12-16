import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { FacebookIcon, GithubIcon, LinkedinIcon } from "./BrandIcons";

export default function SocialLinks({ className = "" }: { className?: string }) {
  const items = [
    { href: profile.socials.github, label: "GitHub", Icon: GithubIcon },
    { href: profile.socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: profile.socials.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
  ].filter((i) => i.href);

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            aria-label={label}
            className="glass glow-hover grid size-10 place-items-center rounded-full text-muted hover:text-ink"
          >
            <Icon className="size-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
