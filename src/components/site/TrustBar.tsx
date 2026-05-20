const ITEMS = [
  "ISO 9001 Certified",
  "15+ Years of Excellence",
  "Award-Winning Care",
  "Painless Technology",
  "2,000+ Patients",
  "5-Star Hospitality",
];

export function TrustBar() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <section aria-label="Credentials" className="relative -mt-6 z-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="glass rounded-full py-4 overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {row.map((it, i) => (
              <div key={i} className="flex items-center gap-12 px-8 text-xs uppercase tracking-[0.25em] text-foreground/65">
                <span>{it}</span>
                <span className="h-1 w-1 rounded-full bg-gold/70" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
