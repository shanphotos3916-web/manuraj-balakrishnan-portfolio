interface SectionEyebrowProps {
  label: string;
  className?: string;
}

/** Editorial section label: a short accent rule followed by an uppercase title. */
export function SectionEyebrow({ label, className = "" }: SectionEyebrowProps) {
  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <span aria-hidden="true" className="h-px w-10 bg-[var(--accent)]" />
      <span className="text-xs font-semibold tracking-[0.22em] text-[var(--text-secondary)] uppercase">
        {label}
      </span>
    </div>
  );
}
