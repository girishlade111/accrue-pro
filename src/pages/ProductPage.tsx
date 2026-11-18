import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Shield, Cpu, Layers, Check, X } from "lucide-react";
import { PRODUCTS, ASSETS } from "../data/ecosystem";
import { useTheme } from "../components/ThemeProvider";
import {
  FaqSection,
  SafeImage,
  SectionBadge,
} from "../components/ui/Primitives";
import {
  GbCoderMockup,
  LandConverterMockup,
  LsPdfMockup,
  Md2PdfMockup,
} from "../components/InteractiveShowcase";
import { fadeInUp } from "../lib/animations";

export function ProductPage() {
  const { theme } = useTheme();
  const [activeBlueprint, setActiveBlueprint] = useState("gb-coder");

  const blueprints: Record<
    string,
    { title: string; subtitle: string; details: string[]; ui: React.ReactNode }
  > = {
    "gb-coder": {
      title: "GB Coder Architecture",
      subtitle: "Monaco Editor + WebContainers virtual Node.js runtime + IndexedDB workspace persistence.",
      details: [
        "Zero remote container latency: Node.js executes inside browser WASM.",
        "Cross-origin isolated preview iframe with instant HMR simulation.",
        "Automatic snapshot persistence across tab refreshes without login.",
      ],
      ui: <GbCoderMockup />,
    },
    "ls-pdf": {
      title: "LS PDF Worker Architecture",
      subtitle: "17 client-side PDF tools isolated inside dedicated Web Worker threads.",
      details: [
        "Transferable ArrayBuffers prevent UI freezes on large multi-page PDFs.",
        "Strict CSP ensures zero document bytes leave local RAM.",
        "Canvas page thumbnail extraction at 60fps.",
      ],
      ui: <LsPdfMockup />,
    },
    md2pdf: {
      title: "MD2PDF Publishing Engine",
      subtitle: "GitHub Repository tree ingestion compiled via Unified AST and KaTeX.",
      details: [
        "Resolves relative repository Markdown images automatically.",
        "Paged Media CSS rules guarantee clean code-block and table page breaks.",
        "Sub-millisecond LaTeX equation rendering via KaTeX.",
      ],
      ui: <Md2PdfMockup />,
    },
    "bharat-land": {
      title: "Bharat Land Computational Matrix",
      subtitle: "State-aware regional unit conversions with explicit formula transparency.",
      details: [
        "Auditable square-foot baseline shown alongside every converted value.",
        "Supports Guntha, Bigha, Biswa, Kattha, Acre, Hectare, SqFt, and SqM.",
        "Installable offline PWA built for field surveys.",
      ],
      ui: <LandConverterMockup />,
    },
  };

  const current = blueprints[activeBlueprint];

  return (
    <main>
      {/* Hero */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 pt-14 pb-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-3xl"
          >
            <SectionBadge label="LADESTACK ECOSYSTEM" />
            <h1 className="mt-5 text-4xl md:text-[52px] font-display font-medium tracking-[-0.035em] leading-[1.08] text-[var(--text-primary)] text-balance">
              One ecosystem for browser-first creation, local processing, and rapid automation
            </h1>
            <p className="mt-5 text-[16px] md:text-[18px] text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              Every utility in the LadeStack suite is engineered around a single rule: deliver immediate practical value without forcing sign-ups, uploads, or bloated subscriptions.
            </p>
          </motion.div>

          {/* Architectural Diagram Hero Card */}
          <div className="mt-12 relative rounded-2xl border border-[var(--border-subtle)] p-6 md:p-10 overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              <SafeImage
                src={theme === "dark" ? ASSETS.heroDark : ASSETS.heroLight}
                alt="Ecosystem metallic wave backdrop"
                className="w-full h-full object-cover opacity-70"
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-5 space-y-2.5">
                <div className="text-xs font-mono uppercase text-[var(--text-muted)]">
                  Inputs
                </div>
                {["Code Files & Repos", "Confidential PDFs", "Markdown & Equations", "Regional Land Units"].map((x) => (
                  <div
                    key={x}
                    className="px-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-primary)]"
                  >
                    {x}
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[var(--border-focus)] bg-[var(--surface-elevated)] p-6 text-center space-y-3 shadow-lg">
                <Cpu className="w-7 h-7 mx-auto text-[var(--text-primary)]" />
                <div className="text-base font-display font-semibold text-[var(--text-primary)]">
                  Local-First Browser Runtime
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  WebContainers · WebAssembly · OffscreenCanvas · IndexedDB
                </p>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-5 space-y-2.5">
                <div className="text-xs font-mono uppercase text-[var(--text-muted)]">
                  Verified Outputs
                </div>
                {["Live App Preview + ZIP", "Compressed Local PDF", "Print-Ready A4 Book", "Auditable Unit Math"].map((x) => (
                  <div
                    key={x}
                    className="px-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-primary)]"
                  >
                    {x}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Blueprint Switcher */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-20">
          <SectionBadge label="ARCHITECTURE BLUEPRINTS" />
          <h2 className="mt-4 text-3xl md:text-[40px] font-display font-medium tracking-[-0.03em] text-[var(--text-primary)]">
            Inspect how each product works under the hood
          </h2>

          <div className="mt-8 flex flex-wrap gap-2">
            {[
              { id: "gb-coder", label: "GB Coder" },
              { id: "ls-pdf", label: "LS PDF" },
              { id: "md2pdf", label: "MD2PDF" },
              { id: "bharat-land", label: "Bharat Land Converter" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveBlueprint(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider border transition-colors ${
                  activeBlueprint === tab.id
                    ? "bg-[var(--text-primary)] text-[var(--bg-primary)] border-[var(--text-primary)]"
                    : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-4">
              <h3 className="text-xl font-display font-medium text-[var(--text-primary)]">
                {current.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {current.subtitle}
              </p>
              <ul className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
                {current.details.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-sm text-[var(--text-primary)]">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-[var(--text-secondary)]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">{current.ui}</div>
          </div>
        </div>
      </section>

      {/* Full 7-Product Directory */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-20">
          <SectionBadge label="ALL 7 PRODUCTS" />
          <h2 className="mt-4 text-3xl font-display font-medium tracking-[-0.03em] text-[var(--text-primary)]">
            Live ecosystem directory
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[var(--border-subtle)] rounded-2xl overflow-hidden divide-y md:divide-x divide-[var(--border-subtle)]">
            {PRODUCTS.map((prod) => (
              <div key={prod.id} className="p-6 bg-[var(--bg-primary)] flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      {prod.metric} · {prod.metricLabel}
                    </span>
                    <a
                      href={prod.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${prod.name}`}
                      className="p-1.5 rounded-md border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <h3 className="mt-3 text-lg font-display font-semibold text-[var(--text-primary)]">
                    {prod.name}
                  </h3>
                  <div className="text-xs text-[var(--text-muted)]">{prod.tagline}</div>
                  <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {prod.summary}
                  </p>
                </div>

                <div className="text-xs font-mono text-[var(--text-muted)] pt-3 border-t border-[var(--border-subtle)]">
                  {prod.stack.join(" · ")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Benchmark Matrix */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-20">
          <SectionBadge label="PRIVACY BENCHMARK" />
          <h2 className="mt-4 text-3xl font-display font-medium tracking-[-0.03em] text-[var(--text-primary)]">
            Local-first computing vs. legacy cloud tools
          </h2>

          <div className="mt-8 overflow-x-auto border border-[var(--border-subtle)] rounded-xl">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] text-xs font-mono uppercase text-[var(--text-muted)]">
                <tr>
                  <th className="py-3.5 px-5">Architecture Property</th>
                  <th className="py-3.5 px-5">LadeStack Utilities</th>
                  <th className="py-3.5 px-5">Typical Cloud Converters</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {[
                  { prop: "Document Upload Required", ls: "Zero (Local RAM)", cloud: "Mandatory Server Upload" },
                  { prop: "Sign-Up / Paywall Walls", ls: "None", cloud: "Task Limits & Subscriptions" },
                  { prop: "Offline Capability", ls: "Supported (IndexedDB / PWA)", cloud: "Unavailable" },
                  { prop: "Tracking Cookies", ls: "Zero", cloud: "Third-Party Ad Networks" },
                ].map((row) => (
                  <tr key={row.prop} className="hover:bg-[var(--bg-secondary)]">
                    <td className="py-3.5 px-5 font-medium text-[var(--text-primary)]">{row.prop}</td>
                    <td className="py-3.5 px-5 text-[var(--text-primary)] inline-flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>{row.ls}</span>
                    </td>
                    <td className="py-3.5 px-5 text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-2">
                        <X className="w-4 h-4 opacity-60" />
                        <span>{row.cloud}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FaqSection />
    </main>
  );
}
