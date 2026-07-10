interface SectionEyebrowProps {
  index: string;
  label: string;
}

export default function SectionEyebrow({ index, label }: SectionEyebrowProps) {
  return (
    <div className="relative mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-signal">
      <span
        className="absolute -left-[41px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-signal bg-ink"
        aria-hidden="true"
      />
      <span>{index}</span>
      <span className="text-paper-muted">{label}</span>
    </div>
  );
}
