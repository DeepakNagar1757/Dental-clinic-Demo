import { motion } from "framer-motion";
import { useState } from "react";
import d1 from "@/assets/doctor-1.jpg";
import d2 from "@/assets/doctor-2.jpg";
import d3 from "@/assets/doctor-3.jpg";

const TEAM = [
  { name: "Dr. Elena Marsh", role: "Cosmetic & Veneers", years: "16 yrs", img: d1, bio: "Trained at NYU College of Dentistry. Pioneer of the PureSmile veneer protocol." },
  { name: "Dr. Adrien Cole", role: "Implantology", years: "14 yrs", img: d2, bio: "Board-certified prosthodontist with over 1,200 successful implant cases." },
  { name: "Dr. Marcus Lin", role: "Orthodontics · Invisalign", years: "12 yrs", img: d3, bio: "Diamond+ Invisalign provider. Specialist in adult orthodontics." },
];

export function Team() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="team" className="relative py-32 md:py-40 bg-ice">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-foreground/55">The team</span>
          <h2 className="mt-4 font-serif text-5xl md:text-7xl leading-[1.02] text-balance">
            Meet your<br />
            <span className="italic text-foreground/70">smile specialists.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TEAM.map((t, i) => (
            <motion.button
              key={t.name}
              onClick={() => setOpen(open === i ? null : i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.7 }}
              className="group text-left"
              data-cursor="hover"
            >
              <div className="relative overflow-hidden rounded-3xl aspect-[3/4] bg-warm">
                <img
                  src={t.img}
                  alt={t.name}
                  loading="lazy"
                  className="size-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1.2s] scale-105 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/0 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6 text-pearl">
                  <div className="text-xs uppercase tracking-[0.25em] text-mint/90">{t.role}</div>
                  <div className="mt-2 font-serif text-2xl">{t.name}</div>
                  <div className="text-xs text-pearl/60 mt-1">{t.years} experience</div>
                </div>
              </div>
              <motion.div
                initial={false}
                animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="mt-5 text-sm text-foreground/70 leading-relaxed">{t.bio}</p>
              </motion.div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
