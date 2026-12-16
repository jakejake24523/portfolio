"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** Types each phrase, pauses, deletes, moves to the next. Shows the first phrase statically for reduced motion. */
export default function Typewriter({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const full = phrases[index % phrases.length];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 300;

    const timer = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else setText(full.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, phrases, reduceMotion]);

  return (
    <span aria-label={phrases.join(", ")}>
      <span aria-hidden="true">{reduceMotion ? phrases[0] : text}</span>
      <span aria-hidden="true" className="animate-caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-teal" />
    </span>
  );
}
