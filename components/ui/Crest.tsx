// Bespoke botanical crest — the school's mark, drawn as one thin line.
export function Crest({ size = 30, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="16" cy="16" r="14.25" opacity="0.55" />
      <path d="M16 26.5V8.5" />
      <path d="M16 18.4c-3.6 0-5.9-2.3-5.8-5.7 3.4.1 5.8 2.4 5.8 5.7Z" />
      <path d="M16 14.2c3.6 0 5.9-2.3 5.8-5.7-3.4.1-5.8 2.4-5.8 5.7Z" />
      <path d="M11.2 26.5h9.6" opacity="0.55" />
    </svg>
  );
}

// Small botanical divider used between sections.
export function BotanicalRule({ className = '' }: { className?: string }) {
  return (
    <svg
      width="120"
      height="12"
      viewBox="0 0 120 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className={className}
    >
      <path d="M0 6h46M74 6h46" opacity="0.5" />
      <path d="M60 10.5V4.5" />
      <path d="M60 6.6c-2.4 0-4-1.5-4-3.8 2.3.1 4 1.6 4 3.8Z" />
      <path d="M60 6.6c2.4 0 4-1.5 4-3.8-2.3.1-4 1.6-4 3.8Z" />
    </svg>
  );
}
