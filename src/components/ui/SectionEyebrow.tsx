interface SectionEyebrowProps {
  index: string;
  label: string;
}

export default function SectionEyebrow({ index, label }: SectionEyebrowProps) {
  return (
    <div className="relative mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-signal">
      <span
        className="absolute -left-[30px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-signal bg-ink sm:-left-[62px]"
        aria-hidden="true"
      />
      <span>{index}</span>
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-paper-muted">{label}</h2>
    </div>
  );
}
