import { Instagram, Twitter, Facebook, Linkedin } from "lucide-react";
import { Logo } from "./Logo";

const NAV = ["Services", "Why Us", "Gallery", "Team", "Pricing", "Book"];

export function Footer() {
  return (
    <footer className="relative bg-navy text-pearl pt-20 pb-10">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-mint to-transparent" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-3 gap-12 items-start">
          <div>
            <div className="text-pearl"><Logo /></div>
            <p className="mt-5 text-sm text-pearl/55 max-w-xs leading-relaxed">
              Your Smile. Perfected. Advanced cosmetic and general dentistry, in a setting designed to feel nothing like a clinic.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-pearl/70 md:justify-center">
            {NAV.map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, "")}`} className="hover:text-mint transition-colors">{l}</a>
            ))}
          </nav>
          <div className="flex md:justify-end gap-3">
            {[Instagram, Twitter, Facebook, Linkedin].map((I, i) => (
              <a key={i} href="#" aria-label="social" className="size-10 rounded-full border border-pearl/15 flex items-center justify-center transition-all hover:bg-mint hover:border-mint hover:text-navy hover:scale-110">
                <I className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-16 pt-6 border-t border-pearl/10 flex flex-wrap justify-between gap-3 text-xs text-pearl/45">
          <span>© {new Date().getFullYear()} PureSmile Dental. All rights reserved.</span>
          <span>Built with precision. Just like your smile.</span>
        </div>
      </div>
    </footer>
  );
}
