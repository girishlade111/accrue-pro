import React from "react";
import { Link } from "react-router-dom";
import { BrandMatrixLogo } from "./Header";
import { CtaBanner } from "./ui/Primitives";
import { FOUNDER_PROFILE } from "../data/ecosystem";

export function Footer() {
  return (
    <footer className="bg-[#0B0A09] text-white">
      <CtaBanner />

      <div className="arch-container-dark px-6 md:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#24201E]">
          {/* Column 1: Brand Positioning */}
          <div className="md:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 text-lg font-display font-semibold text-white"
              >
                <BrandMatrixLogo />
                <span>LadeStack</span>
              </Link>
              <p className="mt-4 text-sm text-neutral-400 max-w-xs leading-relaxed">
                {FOUNDER_PROFILE.fullName} — {FOUNDER_PROFILE.headline}. Built in {FOUNDER_PROFILE.location}.
              </p>
              <p className="mt-3 text-xs font-mono text-neutral-500">
                {FOUNDER_PROFILE.email}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-400">
              <a
                href={FOUNDER_PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-md border border-white/10 hover:border-white/30 hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href={FOUNDER_PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-md border border-white/10 hover:border-white/30 hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={FOUNDER_PROFILE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-md border border-white/10 hover:border-white/30 hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href={FOUNDER_PROFILE.socials.codepen}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-md border border-white/10 hover:border-white/30 hover:text-white transition-colors"
              >
                CodePen
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.08em] text-neutral-500">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li><Link to="/product" className="hover:text-white transition-colors">Product</Link></li>
              <li><Link to="/solutions" className="hover:text-white transition-colors">Solutions</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/case-study" className="hover:text-white transition-colors">Case Study</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.08em] text-neutral-500">
              Resources
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li><Link to="/blogs" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/about#collaboration" className="hover:text-white transition-colors">Career</Link></li>
              <li><Link to="/integrations" className="hover:text-white transition-colors">Integrations</Link></li>
              <li><Link to="/changelog" className="hover:text-white transition-colors">Changelog</Link></li>
              <li><Link to="/#faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Column 4: More */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.08em] text-neutral-500">
              More
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-conditions" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link to="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link to="/waitlist" className="hover:text-white transition-colors">Waitlist</Link></li>
              <li><Link to="/404" className="hover:text-white transition-colors">404</Link></li>
            </ul>
          </div>
        </div>

        {/* Giant Hollow Stroke Wordmark */}
        <div className="py-10 overflow-hidden border-b border-[#24201E]">
          <div
            aria-hidden="true"
            className="footer-outline-wordmark text-[13vw] md:text-[138px] leading-none text-center tracking-tight"
          >
            LADESTACK
          </div>
        </div>

        {/* Clean Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            © 2026 Girish Balaso Lade. Built with precision and Framer Motion. Zero tracking cookies.
          </p>
          <a
            href={`mailto:${FOUNDER_PROFILE.email}`}
            className="font-mono hover:text-neutral-300 transition-colors"
          >
            {FOUNDER_PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
