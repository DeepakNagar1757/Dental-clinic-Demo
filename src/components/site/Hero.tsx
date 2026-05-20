import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroTooth from "@/assets/hero-tooth.jpg";
import { ArrowRight, Star, ChevronDown } from "lucide-react";

const headline = ["Your", "Smile.", "Perfected."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-screen overflow-hidden gradient-hero pt-32 pb-24"
    >
      {/* ambient bokeh */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-32 h-[480px] w-[480px] rounded-full bg-mint/25 blur-[120px]" />
        <div className="absolute top-1/3 -right-32 h-[520px] w-[520px] rounded-full bg-gold/20 blur-[140px]" />
      </div>

      <motion.div style={{ opacity }} className="relative mx-auto max-w-7xl px-6 grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-foreground/70"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-mint animate-pulse-soft" />
            Now welcoming new patients
          </motion.div>

          <h1 className="mt-7 font-serif text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] tracking-tight text-balance">
            {headline.map((word, i) => (
              <span key={i} className="overflow-hidden inline-block mr-3 align-bottom">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.3 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {i === 2 ? (
                    <span className="italic font-light bg-gradient-to-r from-navy via-mint to-gold bg-clip-text text-transparent">
                      {word}
                    </span>
                  ) : (
                    word
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-8 max-w-lg text-lg text-foreground/70 leading-relaxed"
          >
            Where clinical precision meets five-star luxury. Bespoke cosmetic and
            general dentistry, crafted with quiet confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#book"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-[oklch(0.78_0.13_85)] px-7 py-3.5 text-sm font-medium text-navy shadow-[var(--shadow-gold)] transition-transform hover:scale-[1.03]"
            >
              Book a Consultation
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full hairline bg-pearl/40 px-7 py-3.5 text-sm font-medium text-navy backdrop-blur transition-colors hover:bg-pearl"
            >
              Explore Services
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 1 }}
            className="mt-12 inline-flex items-center gap-3 rounded-2xl glass px-5 py-3"
          >
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3.5 fill-gold text-gold" />
              ))}
            </div>
            <span className="text-sm font-medium">4.9</span>
            <span className="h-3 w-px bg-foreground/15" />
            <span className="text-sm text-foreground/70">
              <span className="font-semibold text-foreground">2,000+</span> smiles transformed
            </span>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          style={{ y }}
          className="md:col-span-5 relative aspect-square md:aspect-auto md:h-[640px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 overflow-hidden rounded-[2rem] shadow-2xl"
            style={{ perspective: 1200 }}
          >
            <img
              src={heroTooth}
              alt="A luminous tooth — symbol of PureSmile precision"
              width={1024}
              height={1024}
              className="size-full object-cover animate-float"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
          </motion.div>

          {/* floating tags */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="absolute -left-4 top-10 glass rounded-2xl px-4 py-3 text-xs"
          >
            <div className="text-foreground/60 uppercase tracking-wider">Painless</div>
            <div className="font-serif text-lg text-navy">Sedation-grade</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="absolute -right-2 bottom-16 glass rounded-2xl px-4 py-3 text-xs"
          >
            <div className="text-foreground/60 uppercase tracking-wider">Certified</div>
            <div className="font-serif text-lg text-navy">ISO 9001</div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/50"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="size-4 animate-pulse-soft" />
      </motion.div>
    </section>
  );
}
