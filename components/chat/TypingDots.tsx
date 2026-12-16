import { motion } from "framer-motion";

export default function TypingDots() {
  return (
    <li className="flex items-center gap-1 self-start rounded-2xl border border-line bg-white/[0.04] px-4 py-3" aria-label="Orbit is typing">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="size-1.5 rounded-full bg-teal"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </li>
  );
}
