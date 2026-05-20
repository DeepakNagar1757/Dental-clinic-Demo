import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

const QA = [
  { q: "Will my treatment be painful?", a: "Most procedures at PureSmile are virtually painless thanks to laser-guided techniques and computer-aided anesthesia. Sedation options are available for any procedure on request." },
  { q: "How is pricing determined?", a: "Every plan is quoted in full before treatment begins — including materials, doctor’s time, and follow-ups. No surprise fees, ever." },
  { q: "How long does a smile makeover take?", a: "Typical timelines range from 2 visits over 10 days (veneers) to 9–12 months (full orthodontic alignment). Your specialist will map this precisely during consultation." },
  { q: "Do you offer Invisalign?", a: "Yes — we’re a Diamond+ provider. Plans are 3D-printed in-house and reviewed weekly via remote check-ins." },
  { q: "Do you treat children?", a: "We treat patients of all ages with a dedicated pediatric specialist who creates calm, friendly first visits." },
  { q: "What payment options are available?", a: "We accept all major cards, bank transfers, and offer interest-free EMI plans for treatments above $1,200." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative py-32 md:py-40 bg-pearl">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-foreground/55">Frequently asked</span>
          <h2 className="mt-4 font-serif text-5xl md:text-6xl">Questions, answered.</h2>
        </div>
        <div className="divide-y divide-border">
          {QA.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-7 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-2xl md:text-3xl text-foreground">{item.q}</span>
                  <span className={`shrink-0 size-10 rounded-full hairline flex items-center justify-center transition-transform duration-500 ${isOpen ? "rotate-45 bg-navy text-pearl" : ""}`}>
                    <Plus className="size-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 max-w-2xl text-foreground/70 leading-relaxed">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
