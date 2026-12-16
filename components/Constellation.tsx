"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";

/** Deterministic star positions (in %) along a gentle wave so the layout is stable between renders. */
function position(i: number, n: number) {
  const x = 8 + (84 * (i + 0.5)) / n;
  const y = (i % 2 === 0 ? 66 : 32) + Math.sin(i * 2.3) * 6; // zigzag keeps labels apart
  return { x, y };
}

/** Projects as stars in a constellation. Click a star to show its card. */
export default function Constellation({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState(projects[0]?.slug);
  const current = projects.find((p) => p.slug === selected) ?? projects[0];
  const points = projects.map((_, i) => position(i, projects.length));

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <div className="glass relative h-[360px] overflow-hidden rounded-3xl sm:h-[420px]">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline
            points={points.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="url(#constellation-line)"
            strokeWidth="0.3"
            strokeDasharray="1 1"
            vectorEffect="non-scaling-stroke"
          />
          <defs>
            <linearGradient id="constellation-line" x1="0" x2="1">
              <stop offset="0" stopColor="var(--aurora-teal)" />
              <stop offset="0.5" stopColor="var(--aurora-violet)" />
              <stop offset="1" stopColor="var(--aurora-magenta)" />
            </linearGradient>
          </defs>
        </svg>

        {projects.map((p, i) => {
          const active = p.slug === current?.slug;
          return (
            <button
              key={p.slug}
              type="button"
              onClick={() => setSelected(p.slug)}
              aria-pressed={active}
              className="group absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${points[i].x}%`, top: `${points[i].y}%` }}
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? "size-5 bg-white shadow-[0_0_25px_6px_rgba(139,92,246,0.8)]"
                    : "size-3 bg-teal shadow-[0_0_14px_3px_rgba(45,212,191,0.6)] group-hover:size-4"
                }`}
              />
              <span
                className={`absolute top-full left-1/2 mt-2 -translate-x-1/2 text-xs whitespace-nowrap transition-opacity ${
                  active ? "text-ink opacity-100" : "text-muted opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 sm:opacity-70"
                }`}
              >
                {p.title}
              </span>
            </button>
          );
        })}
        <p className="absolute bottom-3 left-4 text-xs text-muted">Click a star to explore ✦</p>
      </div>

      <AnimatePresence mode="wait">
        {current && (
          <motion.div
            key={current.slug}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <ProjectCard project={current} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
