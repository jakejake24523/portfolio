import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, ExternalLink, User } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import Footer from "@/components/Footer";
import ProjectThumb from "@/components/ProjectThumb";
import TechTags from "@/components/TechTags";
import { getProject, projects } from "@/data/projects";
import { profile } from "@/data/profile";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    // Page-level openGraph replaces the layout's, so repeat what link previews need
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
      url: `/projects/${project.slug}`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${profile.name} — Portfolio` }],
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <article id="top" className="mx-auto w-full max-w-4xl px-4 pt-32 pb-20 sm:px-6">
        <Link href="/#projects" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4" /> All projects
        </Link>

        <p className="mb-2 text-sm tracking-[0.3em] text-teal uppercase">{project.category}</p>
        <h1 className="font-display text-4xl font-bold sm:text-5xl">
          <span className="text-aurora">{project.title}</span>
        </h1>
        <p className="mt-4 text-lg text-muted">{project.summary}</p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-4" /> {project.year}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <User className="size-4" /> {project.role}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="glass glow-hover inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium">
              <GithubIcon className="size-4" /> Source code
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal via-violet to-magenta px-5 py-2.5 text-sm font-medium text-white"
            >
              <ExternalLink className="size-4" /> Live demo
            </a>
          )}
        </div>

        <ProjectThumb project={project} sizes="(max-width: 896px) 100vw, 896px" className="glass mt-10 aspect-[16/9] w-full rounded-3xl" />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section className="glass rounded-3xl p-6">
            <h2 className="mb-3 font-display text-lg font-semibold">The problem</h2>
            <p className="leading-relaxed text-muted">{project.problem}</p>
          </section>
          <section className="glass rounded-3xl p-6">
            <h2 className="mb-3 font-display text-lg font-semibold">The solution</h2>
            <p className="leading-relaxed text-muted">{project.solution}</p>
          </section>
        </div>

        <section className="glass gradient-border mt-6 rounded-3xl p-6">
          <h2 className="mb-4 font-display text-lg font-semibold">Highlights</h2>
          <ul className="space-y-3">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-ink/85">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-teal" />
                {h}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="mb-3 font-display text-lg font-semibold">Built with</h2>
          <TechTags tech={project.tech} />
        </section>

        {next && next.slug !== project.slug && (
          <Link
            href={`/projects/${next.slug}`}
            className="glass glow-hover mt-14 flex items-center justify-between rounded-3xl p-6"
          >
            <span>
              <span className="block text-xs tracking-widest text-muted uppercase">Next project</span>
              <span className="font-display text-xl font-semibold">{next.title}</span>
            </span>
            <ArrowLeft className="size-5 rotate-180 text-teal" />
          </Link>
        )}
      </article>
      <Footer />
    </>
  );
}
