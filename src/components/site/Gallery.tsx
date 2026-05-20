import { useRef, useState } from "react";
import before1 from "@/assets/before-1.jpg";
import after1 from "@/assets/after-1.jpg";

const CASES = [
  { title: "Porcelain Veneers", duration: "2 visits · 10 days", before: before1, after: after1 },
  { title: "Professional Whitening", duration: "Single session · 90 min", before: before1, after: after1 },
  { title: "Invisalign", duration: "9-month plan", before: before1, after: after1 },
];

function Compare({ before, after, title }: { before: string; after: string; title: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const drag = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };
  return (
    <div
      ref={ref}
      onMouseMove={(e) => e.buttons === 1 && drag(e.clientX)}
      onTouchMove={(e) => drag(e.touches[0].clientX)}
      className="relative aspect-[4/3] overflow-hidden rounded-3xl select-none cursor-ew-resize bg-navy"
      data-cursor="hover"
    >
      <img src={after} alt={`${title} after`} loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img
          src={before}
          alt={`${title} before`}
          loading="lazy"
          className="absolute inset-0 h-full object-cover"
          style={{ width: `${10000 / pos}%`, maxWidth: "none" }}
        />
      </div>
      <div
        className="absolute top-0 bottom-0 w-px bg-pearl shadow-[0_0_20px_rgba(255,255,255,0.6)]"
        style={{ left: `${pos}%` }}
      >
        <div
          onMouseDown={(e) => { e.preventDefault(); const move = (ev: MouseEvent) => drag(ev.clientX); const up = () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); }; window.addEventListener("mousemove", move); window.addEventListener("mouseup", up); }}
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 size-11 rounded-full glass flex items-center justify-center text-navy"
        >
          <span className="text-xs">◀ ▶</span>
        </div>
      </div>
      <span className="absolute top-4 left-4 rounded-full glass-dark text-pearl text-[10px] uppercase tracking-[0.2em] px-3 py-1">Before</span>
      <span className="absolute top-4 right-4 rounded-full glass-dark text-pearl text-[10px] uppercase tracking-[0.2em] px-3 py-1">After</span>
    </div>
  );
}

export function Gallery() {
  return (
    <section id="gallery" className="relative py-32 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-foreground/55">Smile Gallery</span>
            <h2 className="mt-4 font-serif text-5xl md:text-7xl leading-[1.02] text-balance">
              Real results.<br />
              <span className="italic text-foreground/70">Drag to reveal.</span>
            </h2>
          </div>
          <p className="text-sm text-foreground/60 max-w-xs">Slide the handle on any case below to compare the before and after up close.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {CASES.map((c) => (
            <figure key={c.title} className="group">
              <Compare {...c} />
              <figcaption className="mt-5 flex items-baseline justify-between">
                <span className="font-serif text-xl">{c.title}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-foreground/50">{c.duration}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
