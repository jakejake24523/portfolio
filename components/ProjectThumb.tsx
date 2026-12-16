import Image from "next/image";
import type { Project } from "@/data/projects";

const GRADIENTS = [
  "from-teal/60 via-violet/40 to-space-2",
  "from-violet/60 via-magenta/40 to-space-2",
  "from-magenta/50 via-violet/40 to-space-2",
  "from-teal/50 via-sky-500/30 to-space-2",
];

function hash(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h);
}

/** Screenshot if the project has one, otherwise a generated cosmic gradient with initials. */
type Props = {
  project: Project;
  className?: string;
  /** How wide the image is shown, so Next.js serves a sharp enough file. */
  sizes?: string;
};

export default function ProjectThumb({
  project,
  className = "",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px",
}: Props) {
  if (project.image) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={project.image} alt={`${project.title} screenshot`} fill sizes={sizes} className="object-cover" />
      </div>
    );
  }
  const initials = project.title
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <div
      aria-hidden="true"
      className={`relative grid place-items-center overflow-hidden bg-gradient-to-br ${GRADIENTS[hash(project.slug) % GRADIENTS.length]} ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_40%)]" />
      <span className="relative font-display text-2xl font-bold tracking-wider text-white/90">{initials}</span>
    </div>
  );
}
