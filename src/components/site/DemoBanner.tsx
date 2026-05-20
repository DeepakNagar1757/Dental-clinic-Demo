import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Sparkles } from "lucide-react";

export function DemoBanner() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <motion.button
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => setOpen(true)}
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[70] group inline-flex items-center gap-3 rounded-full glass-dark text-pearl px-5 py-3 text-sm shadow-2xl hover:scale-[1.03] transition-transform"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-mint opacity-75 animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
        </span>
        <span className="hidden sm:inline">Demo Site — Built by</span>
        <span className="font-medium">Atelier Studio</span>
        <span className="text-mint">·</span>
        <span className="text-pearl/80 group-hover:text-mint transition-colors">Get Your Website →</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-6 bg-navy/60 backdrop-blur"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-pearl p-10 shadow-2xl"
            >
              <button onClick={() => setOpen(false)} aria-label="Close" className="absolute top-5 right-5 size-9 rounded-full hairline flex items-center justify-center hover:bg-ice">
                <X className="size-4" />
              </button>
              <Sparkles className="size-7 text-mint" />
              <h3 className="mt-5 font-serif text-3xl">Like what you see?</h3>
              <p className="mt-3 text-foreground/70 text-sm leading-relaxed">
                This site is a live demo built to showcase what we deliver — premium, animated, conversion-ready websites for clinics, brands and studios.
              </p>
              <form onSubmit={(e) => { e.preventDefault(); setOpen(false); }} className="mt-7 space-y-3">
                <input type="text" placeholder="Your name" className="w-full rounded-full hairline px-5 py-3 text-sm outline-none focus:border-mint" />
                <input type="email" required placeholder="Email" className="w-full rounded-full hairline px-5 py-3 text-sm outline-none focus:border-mint" />
                <button type="submit" className="w-full rounded-full bg-navy text-pearl py-3.5 text-sm font-medium hover:scale-[1.01] transition-transform">
                  Request a proposal
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
