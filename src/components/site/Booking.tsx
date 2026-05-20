import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const SERVICES = ["Whitening", "Veneers", "Invisalign", "Implants", "Root Canal", "Smile Makeover"];

export function Booking() {
  const [done, setDone] = useState(false);
  return (
    <section id="book" className="relative overflow-hidden gradient-navy text-pearl py-32 md:py-40">
      <div aria-hidden className="absolute inset-0 opacity-70">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="absolute rounded-full bg-pearl/30 blur-[1px] animate-float"
            style={{
              left: `${(i * 41) % 100}%`, top: `${(i * 61) % 100}%`,
              width: `${4 + (i % 6)}px`, height: `${4 + (i % 6)}px`,
              animationDelay: `${(i % 7) * 0.5}s`, animationDuration: `${7 + (i % 6)}s`,
            }} />
        ))}
      </div>
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-mint/15 blur-[160px]" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl md:text-7xl leading-[1.02] text-balance"
        >
          Ready for your <span className="italic text-mint">best smile?</span>
        </motion.h2>
        <p className="mt-6 text-pearl/65 max-w-lg mx-auto">Book a complimentary consultation. We’ll listen, plan, and quote — with zero obligation.</p>

        {done ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mt-14 glass-dark rounded-3xl p-12 max-w-xl mx-auto"
          >
            <div className="mx-auto size-16 rounded-full bg-mint/20 flex items-center justify-center">
              <Check className="size-8 text-mint" strokeWidth={2.5} />
            </div>
            <h3 className="mt-5 font-serif text-3xl text-pearl">You’re in.</h3>
            <p className="mt-3 text-pearl/65 text-sm">Our concierge will reach out within one business day to confirm your visit.</p>
          </motion.div>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); setDone(true); }}
            className="mt-14 glass-dark rounded-3xl p-6 md:p-8 max-w-2xl mx-auto text-left"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full name"><input required type="text" className="form" placeholder="Jane Doe" /></Field>
              <Field label="Phone"><input required type="tel" className="form" placeholder="+1 (555) 010-1234" /></Field>
              <Field label="Service">
                <select className="form">
                  {SERVICES.map((s) => <option key={s} className="bg-navy">{s}</option>)}
                </select>
              </Field>
              <Field label="Preferred date"><input required type="date" className="form" /></Field>
            </div>
            <button
              type="submit"
              className="mt-6 group relative w-full overflow-hidden rounded-full bg-gradient-to-r from-gold to-[oklch(0.78_0.13_85)] text-navy py-4 font-medium shadow-[var(--shadow-gold)] transition-transform hover:scale-[1.01]"
            >
              <span className="relative z-10">Reserve my consultation</span>
              <span className="absolute inset-0 bg-pearl/30 opacity-0 group-active:opacity-100 transition-opacity rounded-full scale-0 group-active:scale-150 origin-center" />
            </button>
          </form>
        )}
      </div>
      <style>{`
        .form {
          width: 100%; background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.12); border-radius: 14px;
          padding: 14px 16px; color: white; font-size: 14px;
          transition: all 0.3s; outline: none;
        }
        .form:focus { border-color: var(--mint); background: rgba(255,255,255,0.08); }
        .form::placeholder { color: rgba(255,255,255,0.4); }
      `}</style>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-[0.2em] text-pearl/55">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
