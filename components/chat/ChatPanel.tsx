"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { RotateCcw, Send, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { DEFAULT_CHIPS, intentReplies } from "@/lib/bot/intents";
import { getReply } from "@/lib/bot/matcher";
import type { BotContext, ChatMessage } from "@/lib/bot/types";
import MessageBubble from "./MessageBubble";
import SuggestionChips from "./SuggestionChips";
import TypingDots from "./TypingDots";

const welcome = (): ChatMessage => ({ id: 0, role: "bot", ...intentReplies.greeting() });

/** "Ask Orbit": a scripted assistant that answers from the data/ files. Runs entirely in the browser. */
export default function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [welcome()]);
  const [context, setContext] = useState<BotContext>({});
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const nextId = useRef(1);
  const listRef = useRef<HTMLUListElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Scroll only the message list, never the page
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  function send(text: string) {
    const question = text.trim();
    if (!question || typing) return;
    setInput("");
    setMessages((m) => [...m, { id: nextId.current++, role: "user", text: question }]);

    const { reply, context: next } = getReply(question, context);
    setContext(next);
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, role: "bot", ...reply }]);
      setTyping(false);
    }, 400 + Math.random() * 500);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  function reset() {
    clearTimeout(timer.current);
    setTyping(false);
    setContext({});
    setMessages([welcome()]);
  }

  const last = messages[messages.length - 1];
  const chips = last.role === "bot" ? (last.chips ?? DEFAULT_CHIPS) : [];

  return (
    <div className="glass gradient-border flex h-[560px] bg-space-2/80 max-h-[80vh] w-full flex-col overflow-hidden rounded-3xl shadow-[0_20px_80px_-20px_rgba(139,92,246,0.5)]">
      <header className="flex items-center gap-3 border-b border-line px-5 py-4">
        <span className="relative grid size-10 place-items-center rounded-full bg-gradient-to-br from-teal via-violet to-magenta">
          <Sparkles className="size-5 text-white" />
          <span className="animate-pulse-dot absolute right-0 bottom-0 size-2.5 rounded-full border-2 border-space bg-teal" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display font-semibold">Ask Orbit</p>
          <p className="truncate text-xs text-muted">Ask me anything about {profile.name}</p>
        </div>
        <button
          type="button"
          onClick={reset}
          aria-label="Restart conversation"
          className="grid size-8 place-items-center rounded-full text-muted transition-colors hover:bg-white/10 hover:text-ink"
        >
          <RotateCcw className="size-4" />
        </button>
      </header>

      <ul ref={listRef} aria-live="polite" className="scroll-thin flex flex-1 flex-col gap-4 overflow-y-auto px-4 py-5">
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
        {typing && <TypingDots />}
      </ul>

      <div className="space-y-3 border-t border-line p-4">
        {!typing && chips.length > 0 && <SuggestionChips chips={chips} onPick={send} />}
        <form onSubmit={onSubmit} className="flex items-center gap-2">
          <label htmlFor="chat-input" className="sr-only">
            Ask a question
          </label>
          <input
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about projects, skills, contact…"
            autoComplete="off"
            maxLength={200}
            className="min-w-0 flex-1 rounded-full border border-line bg-white/5 px-4 py-2.5 text-sm placeholder:text-muted/70 focus:border-violet focus:ring-2 focus:ring-violet/30 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            aria-label="Send"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-teal to-violet text-space transition-opacity disabled:opacity-40"
          >
            <Send className="size-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
