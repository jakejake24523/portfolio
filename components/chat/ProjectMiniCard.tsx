import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProject } from "@/data/projects";
import ProjectThumb from "../ProjectThumb";
import TechTags from "../TechTags";

export default function ProjectMiniCard({ slug }: { slug: string }) {
  const project = getProject(slug);
  if (!project) return null;
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex items-center gap-3 rounded-2xl border border-line bg-white/[0.03] p-2 pr-3 transition-colors hover:border-violet/50 hover:bg-white/[0.06]"
    >
      <ProjectThumb project={project} sizes="48px" className="size-12 shrink-0 rounded-xl" />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1 truncate text-sm font-medium">
          {project.title}
          <ArrowUpRight className="size-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </p>
        <div className="mt-1">
          <TechTags tech={project.tech} max={3} />
        </div>
      </div>
    </Link>
  );
}
