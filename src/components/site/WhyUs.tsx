import { motion } from "framer-motion";
import clinic from "@/assets/clinic-interior.jpg";
import enamel from "@/assets/texture-enamel.jpg";

const ROWS = [
  {
    eyebrow: "01 — Painless Technology",
    title: "Comfort, engineered down to the molecule.",
    body: "Laser-guided procedures, computer-aided anesthesia, and sedation options mean most patients feel nothing at all. We obsess over comfort the way couturiers obsess over fit.",
    img: enamel,
  },
  {
    eyebrow: "02 — Specialist Doctors",
    title: "Six specialties. One quiet, exacting clinic.",
    body: "Each treatment is led by a doctor who has only ever practiced that discipline — orthodontics, prosthodontics, endodontics, periodontics, implantology and cosmetic dentistry, under one roof.",
    img: clinic,
  },
  {
    eyebrow: "03 — Transparent Pricing",
    title: "Quoted once. Honored entirely.",
    body: "No upsells. No surprises. Every treatment plan is presented with full pricing, financing options, and timelines before we ever begin. The smile is the only thing meant to surprise you.",
    img: enamel,
  },
];

export function WhyUs() {
  return (
    <section id="why" className="relative py-32 md:py-40 bg-ice">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-24 max-w-3xl">
          <span className="text-xs uppercase tracking-[0.3em] text-foreground/55">The PureSmile difference</span>
          <h2 className="mt-4 font-serif text-5xl md:text-7xl leading-[1.02] text-balance">
            A clinic built for{" "}
            <span className="italic text-mint">the way you want to feel</span>.
          </h2>
        </div>

        <div className="space-y-32">
          {ROWS.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className={`grid md:grid-cols-12 gap-12 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="md:col-span-6 relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                  <img src={r.img} alt="" loading="lazy" className="size-full object-cover transition-transform duration-[1.4s] hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-navy/30 via-transparent to-transparent" />
                </div>
                <div className="absolute -bottom-6 -right-6 size-32 rounded-full bg-gold/30 blur-2xl" />
              </div>
              <div className="md:col-span-6 md:px-6">
                <span className="text-xs uppercase tracking-[0.3em] text-mint">{r.eyebrow}</span>
                <h3 className="mt-5 font-serif text-4xl md:text-5xl leading-[1.05] text-balance">{r.title}</h3>
                <p className="mt-6 text-foreground/70 leading-relaxed max-w-xl">{r.body}</p>
                <div className="mt-8 h-px w-24 bg-gradient-to-r from-mint to-transparent" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
