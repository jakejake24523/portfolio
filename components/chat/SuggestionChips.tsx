export default function SuggestionChips({ chips, onPick }: { chips: string[]; onPick: (chip: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <button
          key={chip}
          type="button"
          onClick={() => onPick(chip)}
          className="rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-xs text-ink/90 transition-colors hover:border-violet hover:bg-violet/25"
        >
          {chip}
        </button>
      ))}
    </div>
  );
}
