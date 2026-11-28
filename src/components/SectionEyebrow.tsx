interface SectionEyebrowProps {
  text: string;
  className?: string;
}

export function SectionEyebrow({ text, className = "" }: SectionEyebrowProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-[var(--brand-border-light)] bg-white px-4 py-1.5 text-xs font-medium tracking-wide text-[var(--brand-primary)] shadow-[0_1px_2px_rgba(0,26,41,0.04)] sm:text-sm ${className}`}
    >
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-accent)]"
        aria-hidden="true"
      />
      {text}
    </span>
  );
}
