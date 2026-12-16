"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, Orbit } from "lucide-react";
import { categories, projects } from "@/data/projects";
import Constellation from "./Constellation";
import ProjectCard from "./ProjectCard";
import Section from "./Section";

type View = "grid" | "constellation";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState<View>("grid");

  const shown = projects
    .filter((p) => filter === "All" || p.category === filter)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

  return (
    <Section id="projects" eyebrow="Selected work" title="Projects I've built">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                filter === c ? "bg-gradient-to-r from-teal to-violet text-space font-medium" : "glass text-muted hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="glass flex rounded-full p-1" role="group" aria-label="Project view">
          {(
            [
              { id: "grid", label: "Grid", Icon: LayoutGrid },
              { id: "constellation", label: "Constellation", Icon: Orbit },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setView(id)}
              aria-pressed={view === id}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-colors ${
                view === id ? "bg-white/10 text-ink" : "text-muted hover:text-ink"
              }`}
            >
              <Icon className="size-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {view === "grid" ? (
        <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <Constellation key={filter} projects={shown} />
      )}
    </Section>
  );
}
