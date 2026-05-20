import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";

const QUOTES = [
  { q: "I have never felt so cared for in a clinic. The whitening was effortless, and the result is genuinely cinematic.", name: "Amara K.", treat: "Whitening" },
  { q: "From the consultation to the final reveal, PureSmile felt closer to a private atelier than a dental office.", name: "Julian R.", treat: "Veneers" },
  { q: "Invisalign with Dr. Lin changed my confidence. The team explained every step with patience and zero pressure.", name: "Priya S.", treat: "Invisalign" },
  { q: "Painless really meant painless. I walked out of a root canal already planning a coffee.", name: "Theo M.", treat: "Root Canal" },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % QUOTES.length), 5000);
    return () => clearInterval(t);
  }, []);
  const q = QUOTES[i];
  return (
    <section className="relative overflow-hidden py-32 md:py-40">
      <div className="absolute inset-0 bg-gradient-to-b from-mint/8 via-warm to-warm" />
      <div className="absolute top-20 -left-32 h-[500px] w-[500px] rounded-full bg-mint/15 blur-[140px]" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-foreground/55">Testimonials</span>
        <h2 className="mt-4 font-serif text-5xl md:text-6xl">What our patients say.</h2>

        <div className="mt-16 glass rounded-3xl p-10 md:p-14 min-h-[320px] flex flex-col items-center justify-center">
          <div className="flex gap-1 mb-6">
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} className="size-4 fill-gold text-gold" />
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="font-serif text-2xl md:text-4xl leading-snug text-balance text-foreground">
                “{q.q}”
              </blockquote>
              <div className="mt-8 text-sm">
                <span className="font-medium">{q.name}</span>
                <span className="text-foreground/50"> · {q.treat}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {QUOTES.map((_, k) => (
            <button
              key={k}
              aria-label={`Show testimonial ${k + 1}`}
              onClick={() => setI(k)}
              className={`h-1.5 rounded-full transition-all ${i === k ? "w-10 bg-navy" : "w-4 bg-navy/20"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
