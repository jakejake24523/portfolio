export default function TechTags({ tech, max }: { tech: string[]; max?: number }) {
  const shown = max ? tech.slice(0, max) : tech;
  const hidden = tech.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map((t) => (
        <li key={t} className="rounded-full border border-line bg-white/5 px-2.5 py-0.5 text-xs text-muted">
          {t}
        </li>
      ))}
      {hidden > 0 && <li className="px-1 py-0.5 text-xs text-muted">+{hidden}</li>}
    </ul>
  );
}
