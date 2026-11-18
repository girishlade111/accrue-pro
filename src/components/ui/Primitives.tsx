import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowRight, Layers } from "lucide-react";
import { accordionVariants, fadeInUp } from "../../lib/animations";
import { ASSETS, FAQS } from "../../data/ecosystem";

export function SectionBadge({
  label,
  dark = false,
}: {
  label: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-md border text-[11px] font-mono font-medium uppercase tracking-[0.08em] max-w-full ${
        dark
          ? "border-white/15 bg-white/5 text-neutral-300"
          : "border-[var(--border-card)] bg-[var(--badge-bg)] text-[var(--text-secondary)]"
      }`}
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
        className="shrink-0 opacity-75"
      >
        <path
          d="M6 1L11 3.5V8.5L6 11L1 8.5V3.5L6 1Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="6" cy="6" r="1.4" fill="currentColor" />
      </svg>
      <span className="sm:whitespace-nowrap leading-snug">{label}</span>
    </div>
  );
}

export function RulerDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full border-y ${
        dark
          ? "border-[var(--dark-section-border)] ruler-ticks-dark"
          : "border-[var(--border-subtle)] ruler-ticks"
      }`}
    />
  );
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-800 dark:to-neutral-900 text-neutral-600 dark:text-neutral-300 p-6 ${className}`}
      >
        <Layers className="w-8 h-8 mb-2 opacity-50" />
        <span className="text-xs font-medium text-center">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="arch-container px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeInUp}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <h2 className="text-3xl md:text-[42px] font-medium tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)] text-balance">
              Have questions?
              <br />
              Find answers.
            </h2>
            <p className="mt-4 text-[15px] text-[var(--text-secondary)] max-w-sm leading-relaxed">
              Clear answers on how LadeStack tools operate locally, why privacy comes first, and how we collaborate.
            </p>
          </motion.div>

          <div className="lg:col-span-7 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] rounded-md py-1"
                  >
                    <span className="text-[16px] md:text-[17px] font-medium text-[var(--text-primary)] group-hover:text-[var(--text-secondary)] transition-colors">
                      {item.question}
                    </span>
                    <span className="shrink-0 w-7 h-7 rounded-md border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial="collapsed"
                        animate="expanded"
                        exit="collapsed"
                        variants={accordionVariants}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-10 text-[15px] leading-[1.65] text-[var(--text-secondary)]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="bg-[#0B0A09] border-b border-[#24201E]">
      <div className="arch-container-dark relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <SafeImage
            src={ASSETS.heroDark}
            alt="Metallic dark architectural ribbons"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/95 via-[#0B0A09]/75 to-[#0B0A09]/85" />
        </div>

        <div className="relative z-10 px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-3xl md:text-[42px] font-medium tracking-[-0.03em] leading-[1.12] text-white text-balance">
              Ready to build practical, privacy-first software together?
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start gap-5">
            <p className="text-[15px] text-neutral-300 leading-relaxed">
              Join developers and creators using LadeStack tools to build faster, learn deeply, and ship without friction.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/girishlade111"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-white text-[#0E0B0A] text-xs font-mono font-medium uppercase tracking-wider hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2"
              >
                <span>VIEW GITHUB</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <Link
                to="/case-study"
                className="px-5 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white text-xs font-mono font-medium uppercase tracking-wider hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                EXPLORE CASE STUDIES
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
