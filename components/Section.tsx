"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
};

/** Every page section: consistent spacing, heading style, and a fade-up reveal on scroll. */
export default function Section({ id, eyebrow, title, children }: Props) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <p className="mb-3 font-display text-sm tracking-[0.3em] text-teal uppercase">{eyebrow}</p>
        <h2 className="mb-12 font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
        {children}
      </motion.div>
    </section>
  );
}
