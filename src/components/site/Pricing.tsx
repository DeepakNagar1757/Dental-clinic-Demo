import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const TIERS = [
  {
    name: "Essential",
    blurb: "Everyday care, refined.",
    full: 480, emi: 49,
    features: ["Annual exam & x-rays", "Professional cleaning ×2", "Cavity treatment", "Emergency hotline"],
  },
  {
    name: "Advanced",
    blurb: "For the cosmetically curious.",
    full: 1480, emi: 129,
    featured: true,
    features: ["Everything in Essential", "Professional whitening", "Smile consultation", "Priority booking", "Hygiene concierge"],
  },
  {
    name: "Signature",
    blurb: "The full PureSmile experience.",
    full: 4800, emi: 399,
    features: ["Everything in Advanced", "Digital smile design", "Up to 8 porcelain veneers", "Private consultation suite", "Lifetime touch-ups"],
  },
];

export function Pricing() {
  const [emi, setEmi] = useState(false);
  return (
    <section id="pricing" className="relative py-32 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-foreground/55">Plans</span>
          <h2 className="mt-4 font-serif text-5xl md:text-7xl leading-[1.02] text-balance">
            Simple. Transparent. <span className="italic">Fair.</span>
          </h2>
          <p className="mt-6 max-w-lg text-foreground/65">Three curated plans. Custom programs are always available — every smile is, after all, one of a kind.</p>

          <div className="mt-10 inline-flex glass rounded-full p-1 text-sm">
            <button onClick={() => setEmi(false)} className={`rounded-full px-5 py-2 transition-all ${!emi ? "bg-navy text-pearl" : "text-foreground/60"}`}>Full payment</button>
            <button onClick={() => setEmi(true)} className={`rounded-full px-5 py-2 transition-all ${emi ? "bg-navy text-pearl" : "text-foreground/60"}`}>Monthly EMI</button>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {TIERS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.7 }}
              className={`group relative rounded-3xl p-10 transition-all duration-500 hover:-translate-y-1 ${
                t.featured ? "bg-navy text-pearl shadow-2xl" : "bg-pearl hairline hover:shadow-[var(--shadow-glass)]"
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-[10px] uppercase tracking-[0.25em] text-navy">Most chosen</span>
              )}
              <div className={`text-xs uppercase tracking-[0.25em] ${t.featured ? "text-mint" : "text-foreground/50"}`}>{t.name}</div>
              <div className="mt-3 font-serif text-2xl">{t.blurb}</div>
              <div className="mt-8 flex items-baseline gap-2">
                <span className="font-serif text-6xl">${emi ? t.emi : t.full}</span>
                <span className={`text-sm ${t.featured ? "text-pearl/60" : "text-foreground/55"}`}>{emi ? "/mo" : " one-time"}</span>
              </div>
              <ul className="mt-10 space-y-3 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check className={`mt-0.5 size-4 ${t.featured ? "text-mint" : "text-mint"}`} />
                    <span className={t.featured ? "text-pearl/85" : "text-foreground/75"}>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#book"
                className={`mt-10 inline-flex w-full items-center justify-center rounded-full py-3 text-sm font-medium transition-all group-hover:scale-[1.02] ${
                  t.featured ? "bg-gradient-to-r from-gold to-[oklch(0.78_0.13_85)] text-navy" : "bg-navy text-pearl"
                }`}
              >
                Choose {t.name}
              </a>
            </motion.div>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-foreground/55">Custom plans available — <a href="#book" className="text-mint underline-offset-4 hover:underline">book a free consultation</a>.</p>
      </div>
    </section>
  );
}
