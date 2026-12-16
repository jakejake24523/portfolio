import { motion } from "framer-motion";
import { Bot, Download, ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";
import type { ChatMessage } from "@/lib/bot/types";
import ProjectMiniCard from "./ProjectMiniCard";

export default function MessageBubble({ message }: { message: ChatMessage }) {
  if (message.role === "user") {
    return (
      <motion.li
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="ml-10 self-end rounded-2xl rounded-br-md bg-gradient-to-br from-violet to-magenta/80 px-4 py-2.5 text-sm text-white shadow-lg shadow-violet/20"
      >
        {message.text}
      </motion.li>
    );
  }

  return (
    <motion.li initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mr-6 flex gap-2.5">
      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-teal to-violet">
        <Bot className="size-4 text-space" />
      </span>
      <div className="min-w-0 flex-1 space-y-2.5">
        <p className="rounded-2xl rounded-tl-md border border-line bg-white/[0.04] px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line">
          {message.text}
        </p>

        {message.projects && message.projects.length > 0 && (
          <div className="space-y-2">
            {message.projects.map((slug) => (
              <ProjectMiniCard key={slug} slug={slug} />
            ))}
          </div>
        )}

        {message.links && message.links.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {message.links.map((l) => {
              const external = l.href.startsWith("http");
              return (
                <a
                  key={l.href}
                  href={l.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 rounded-full border border-teal/40 bg-teal/10 px-3 py-1 text-xs text-teal transition-colors hover:bg-teal/20"
                >
                  {l.label}
                  <ExternalLink className="size-3" />
                </a>
              );
            })}
          </div>
        )}

        {message.resume && (
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal to-violet px-4 py-1.5 text-xs font-medium text-space"
          >
            <Download className="size-3.5" />
            Download resume
          </a>
        )}
      </div>
    </motion.li>
  );
}
