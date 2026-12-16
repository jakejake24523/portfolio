"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Download, Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";
import Section from "./Section";
import SocialLinks from "./SocialLinks";

/** The form opens the visitor's email app with the message pre-filled — free, no backend needed. */
export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `Portfolio inquiry from ${data.get("name")}`;
    const body = `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const field =
    "w-full rounded-2xl border border-line bg-white/5 px-4 py-3 text-sm placeholder:text-muted/70 focus:border-violet focus:ring-2 focus:ring-violet/30 focus:outline-none";

  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something together">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="glass gradient-border flex flex-col gap-6 rounded-3xl p-8">
          <p className="leading-relaxed text-muted">{profile.availability} I usually reply within a day or two.</p>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-teal/30 to-violet/30 text-teal">
              <Mail className="size-5" />
            </span>
            <a href={`mailto:${profile.email}`} className="min-w-0 flex-1 truncate hover:text-teal">
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              className="grid size-9 place-items-center rounded-full text-muted hover:bg-white/10 hover:text-ink"
            >
              {copied ? <Check className="size-4 text-teal" /> : <Copy className="size-4" />}
            </button>
          </div>
          <SocialLinks />
          <a
            href={profile.resume}
            download
            className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-teal via-violet to-magenta px-6 py-3 font-medium text-white shadow-lg shadow-violet/30"
          >
            <Download className="size-4" />
            Download resume
          </a>
        </div>

        <form onSubmit={onSubmit} className="glass space-y-4 rounded-3xl p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5 text-sm">
              <span className="text-muted">Name</span>
              <input name="name" required className={field} placeholder="Jane Recruiter" />
            </label>
            <label className="space-y-1.5 text-sm">
              <span className="text-muted">Email</span>
              <input name="email" type="email" required className={field} placeholder="jane@company.com" />
            </label>
          </div>
          <label className="block space-y-1.5 text-sm">
            <span className="text-muted">Message</span>
            <textarea name="message" required rows={5} className={`${field} resize-none`} placeholder="Hi! We'd love to talk about…" />
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 font-medium transition-colors hover:bg-white/15"
          >
            <Send className="size-4" />
            Send message
          </button>
        </form>
      </div>
    </Section>
  );
}
