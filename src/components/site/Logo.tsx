export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden>
        <path
          d="M16 4c-4 0-6 2-8 2s-4-1-4 2c0 5 1 9 3 14 1.5 3.5 2.5 6 4 6 1.2 0 1.6-2 2.5-4.5.4-1.1.9-1.6 2.5-1.6s2.1.5 2.5 1.6C19.4 26 19.8 28 21 28c1.5 0 2.5-2.5 4-6 2-5 3-9 3-14 0-3-2-2-4-2s-4-2-8-2z"
          fill="currentColor"
        />
        <circle cx="22" cy="11" r="2" fill="var(--gold)" />
      </svg>
      <span className="font-serif text-xl tracking-tight">
        PureSmile<span className="text-mint">.</span>
      </span>
    </div>
  );
}
