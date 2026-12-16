import Link from "next/link";
import { ArrowRight, ExternalLink, Star } from "lucide-react";
import type { Project } from "@/data/projects";
import { GithubIcon } from "./BrandIcons";
import ProjectThumb from "./ProjectThumb";
import TechTags from "./TechTags";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="glass glow-hover group flex h-full flex-col overflow-hidden rounded-3xl">
      <div className="relative">
        <ProjectThumb project={project} className="aspect-[16/9] w-full" />
        {project.featured && (
          <span className="glass absolute top-3 left-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs text-ink">
            <Star className="size-3 fill-current text-teal" /> Featured
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <p className="mb-1 text-xs tracking-widest text-teal uppercase">
            {project.category} · {project.year}
          </p>
          <h3 className="font-display text-xl font-semibold">{project.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
        </div>
        <TechTags tech={project.tech} />
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-medium transition-colors hover:bg-white/15"
          >
            Case study <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} source code`} className="grid size-9 place-items-center rounded-full text-muted hover:bg-white/10 hover:text-ink">
              <GithubIcon className="size-4" />
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`} className="grid size-9 place-items-center rounded-full text-muted hover:bg-white/10 hover:text-ink">
              <ExternalLink className="size-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
