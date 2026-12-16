"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import ChatPanel from "./chat/ChatPanel";
import OrbitAvatar from "./OrbitAvatar";
import SocialLinks from "./SocialLinks";
import Typewriter from "./Typewriter";

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 pt-32 pb-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
      <motion.div className="min-w-0" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
        <div className="mb-8 flex items-center gap-5">
          <OrbitAvatar size={112} />
          <div className="space-y-2">
            {profile.status && (
              <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-teal">
                <span className="animate-pulse-dot size-2 rounded-full bg-teal" />
                {profile.status}
              </span>
            )}
            <p className="flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="size-4" />
              {profile.location}
            </p>
          </div>
        </div>

        <p className="mb-2 font-display text-lg text-muted">Hi, I&apos;m</p>
        <h1 className="font-display text-5xl leading-[1.05] font-bold sm:text-6xl">
          <span className="text-aurora">{profile.name}</span>
        </h1>
        <p className="mt-4 h-8 font-display text-xl text-ink/90 sm:text-2xl">
          <Typewriter phrases={profile.roles} />
        </p>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">{profile.tagline}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal via-violet to-magenta px-6 py-3 font-medium text-white shadow-lg shadow-violet/30 transition-transform hover:-translate-y-0.5"
          >
            View Projects
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href={profile.resume} download className="glass glow-hover inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium">
            <Download className="size-4" />
            Download CV
          </a>
        </div>

        <SocialLinks className="mt-8" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        <ChatPanel />
      </motion.div>
    </section>
  );
}
