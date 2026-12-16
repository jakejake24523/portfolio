"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, Check, CheckCircle2, Copy, Download, Loader2, Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";
import Section from "./Section";
import SocialLinks from "./SocialLinks";

type Status = "idle" | "sending" | "sent" | "error";

function openMailApp(name: string, email: string, message: string) {
  const subject = `Portfolio inquiry from ${name}`;
  const body = `${message}\n\n— ${name} (${email})`;
  window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Sends the message to your inbox through Web3Forms (free, no backend needed).
 * Without a key, it opens the visitor's email app with the message pre-filled instead.
 */
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    if (!profile.contactFormKey) {
      openMailApp(name, email, message);
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: profile.contactFormKey,
          subject: `Portfolio inquiry from ${name}`,
          from_name: "Portfolio contact form",
          name,
          email,
          message,
          botcheck: data.get("botcheck") ? true : "", // hidden spam trap
        }),
      });
      const result = (await res.json()) as { success?: boolean };
      if (!res.ok || !result.success) throw new Error("Send failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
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
          {/* Spam trap: hidden from people, bots fill it in */}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 font-medium transition-colors hover:bg-white/15 disabled:opacity-60"
            >
              {status === "sending" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status === "sent" && (
                <span className="inline-flex items-center gap-1.5 text-teal">
                  <CheckCircle2 className="size-4" /> Thanks! Your message was sent. I&apos;ll get back to you soon.
                </span>
              )}
              {status === "error" && (
                <span className="inline-flex flex-wrap items-center gap-1.5 text-magenta">
                  <AlertCircle className="size-4" /> Couldn&apos;t send right now. Please email me at{" "}
                  <a href={`mailto:${profile.email}`} className="underline">
                    {profile.email}
                  </a>
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
