import { motion } from "framer-motion";
import { Sparkles, Layers, AlignJustify, Anchor, Heart, Smile } from "lucide-react";

const SERVICES = [
  { icon: Sparkles, name: "Teeth Whitening", desc: "Brighten enamel by up to 8 shades in a single sitting." },
  { icon: Layers, name: "Porcelain Veneers", desc: "Hand-sculpted, ultra-thin shells for an editorial smile." },
  { icon: AlignJustify, name: "Invisalign", desc: "Discreet, precision-printed aligners on your timeline." },
  { icon: Anchor, name: "Dental Implants", desc: "Permanent, indistinguishable replacements that last decades." },
  { icon: Heart, name: "Painless Root Canal", desc: "Same-day, sedation-grade comfort with zero downtime." },
  { icon: Smile, name: "Smile Makeover", desc: "A full bespoke design, planned digitally before we begin." },
];

export function Services() {
  return (
    <section id="services" className="relative py-32 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.3em] text-foreground/55">Services</span>
          <h2 className="mt-4 font-serif text-5xl md:text-7xl leading-[1.02] text-balance">
            Every smile.<br />
            <span className="italic text-foreground/70">Expertly crafted.</span>
          </h2>
        </div>

        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border/60 rounded-3xl overflow-hidden hairline">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-warm p-10 transition-all duration-500 hover:bg-pearl"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-mint to-transparent" />
              </div>
              <s.icon
                className="size-7 text-navy transition-all duration-500 group-hover:text-mint group-hover:scale-110 group-hover:-translate-y-1"
                strokeWidth={1.4}
              />
              <h3 className="mt-8 font-serif text-2xl">{s.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/65">{s.desc}</p>
              <div className="mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/40 group-hover:text-mint transition-colors">
                Learn more
                <span className="h-px w-6 bg-current transition-all group-hover:w-10" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
