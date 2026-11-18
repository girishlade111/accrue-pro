import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Plus,
  ShieldCheck,
  Cpu,
  Code2,
  Lock,
  Terminal,
} from "lucide-react";
import {
  ASSETS,
  CHANGELOG_RELEASES,
  FOUNDER_PROFILE,
  SOLUTION_TRACKS,
  TECH_STACK_MARQUEE,
  TESTIMONIALS,
} from "../data/ecosystem";
import {
  fadeInUp,
  marqueeAnimation,
  springDefault,
  staggerContainer,
} from "../lib/animations";
import { useTheme } from "../components/ThemeProvider";
import {
  FaqSection,
  RulerDivider,
  SafeImage,
  SectionBadge,
} from "../components/ui/Primitives";
import {
  GbCoderMockup,
  HeroWorkspaceMockup,
  LandConverterMockup,
  LsPdfMockup,
  McpTerminalMockup,
  Md2PdfMockup,
  ScaleAreaChart,
} from "../components/InteractiveShowcase";

export function HomePage({ onOpenSearch }: { onOpenSearch: () => void }) {
  const { theme } = useTheme();
  const [activeCap, setActiveCap] = useState(0);
  const [activeTrack, setActiveTrack] = useState(0);
  const [expandedStory, setExpandedStory] = useState(0);

  const capabilities = [
    {
      step: "01",
      tab: "In-Browser IDE",
      title: "Browser-native coding with WebContainers & Monaco",
      desc: "Boot a full Node.js environment inside your browser tab, edit TypeScript with IntelliSense, and persist every workspace offline in IndexedDB.",
      component: <GbCoderMockup />,
    },
    {
      step: "02",
      tab: "Local PDF Engine",
      title: "17-in-1 document tools executing via WebAssembly",
      desc: "Merge, compress, split, and watermark sensitive PDFs inside isolated Web Workers. Zero file bytes ever touch an external server.",
      component: <LsPdfMockup />,
    },
    {
      step: "03",
      tab: "Markdown Publishing",
      title: "Compile GitHub repositories into print-ready books",
      desc: "Fetch repository Markdown trees, render mathematical equations via KaTeX, and export clean paged A4 documents in seconds.",
      component: <Md2PdfMockup />,
    },
    {
      step: "04",
      tab: "Regional Math",
      title: "State-aware Indian land measurements without guesswork",
      desc: "Convert Guntha, Bigha, Biswa, Kattha, Acres, and Hectares with explicit regional state formulas printed alongside every result.",
      component: <LandConverterMockup />,
    },
  ];

  const currentTrack = SOLUTION_TRACKS[activeTrack];

  return (
    <main>
      {/* 1. HERO SECTION */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 pt-14 pb-16 md:pt-20 md:pb-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeInUp}>
              <SectionBadge label="UI/UX DESIGNER & FULL-STACK DEVELOPER · FOUNDER OF LADESTACK" />
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="mt-6 text-4xl sm:text-5xl md:text-[58px] font-display font-medium tracking-[-0.035em] leading-[1.06] text-[var(--text-primary)] text-balance"
            >
              The browser-native platform that{" "}
              <span className="text-[var(--text-muted)]">
                replaces bloated tools
              </span>{" "}
              with clean, fast answers
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mt-5 text-[16px] md:text-[18px] text-[var(--text-secondary)] max-w-2xl leading-[1.6]"
            >
              {FOUNDER_PROFILE.fullName} combines mechanical engineering rigor with design-led full-stack development to build free, useful, privacy-conscious software in Pune, India.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/case-study"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-xs font-mono font-medium uppercase tracking-wider text-[var(--text-primary)] shadow-xs hover:bg-[var(--bg-secondary)] transition-colors whitespace-nowrap shrink-0"
              >
                <SafeImage
                  src={ASSETS.founderPortrait}
                  alt="Girish Balaso Lade"
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span>EXPLORE MY WORK</span>
              </Link>
              <a
                href={FOUNDER_PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-mono font-medium uppercase tracking-wider hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                <span>VIEW GITHUB</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </motion.div>

          {/* 3D Metallic Framed Interactive Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springDefault, delay: 0.15 }}
            className="mt-12 relative rounded-2xl border border-[var(--border-subtle)] p-4 sm:p-8 md:p-12 overflow-hidden"
          >
            <div className="absolute inset-0 pointer-events-none">
              <SafeImage
                src={theme === "dark" ? ASSETS.heroDark : ASSETS.heroLight}
                alt="Architectural brushed metallic background"
                className="w-full h-full object-cover opacity-85"
              />
            </div>
            <div className="relative z-10 max-w-4xl mx-auto">
              <HeroWorkspaceMockup onOpenSearch={onOpenSearch} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. INFINITE TECH STACK MARQUEE */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] overflow-hidden">
        <div className="arch-container">
          <div className="overflow-hidden py-5">
            <motion.div
              className="flex w-max items-center"
              animate={marqueeAnimation.animate}
            >
              {[...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE].map((item, idx) => (
                <div
                  key={`${item}-${idx}`}
                  className="px-8 border-r border-[var(--border-subtle)] text-sm font-display font-medium tracking-tight text-[var(--text-secondary)] whitespace-nowrap"
                >
                  {item}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. 4-STEP PROGRESSIVE CAPABILITIES SHOWCASE */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-20 md:py-28">
          <div className="max-w-2xl">
            <SectionBadge label="CAPABILITIES" />
            <h2 className="mt-5 text-3xl md:text-[44px] font-display font-medium tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)] text-balance">
              Everything between the first idea and the shipped product.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Sticky Navigation Tabs */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-2">
              {capabilities.map((cap, idx) => {
                const active = activeCap === idx;
                return (
                  <button
                    key={cap.step}
                    type="button"
                    onClick={() => setActiveCap(idx)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all ${
                      active
                        ? "border-[var(--border-focus)] bg-[var(--surface-elevated)] shadow-xs"
                        : "border-transparent hover:bg-[var(--bg-secondary)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-display font-medium text-[var(--text-primary)]">
                        {cap.step}. {cap.tab}
                      </span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 transition-transform ${
                          active
                            ? "translate-x-0 text-[var(--text-primary)]"
                            : "-translate-x-1 opacity-0"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Stack */}
            <div className="lg:col-span-8 space-y-10">
              {capabilities.map((cap, idx) => (
                <div
                  key={cap.step}
                  onMouseEnter={() => setActiveCap(idx)}
                  className={`p-6 md:p-8 rounded-2xl border transition-colors ${
                    activeCap === idx
                      ? "border-[var(--border-focus)] bg-[var(--bg-secondary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-primary)]"
                  }`}
                >
                  <div className="text-xs font-mono text-[var(--text-muted)]">
                    {cap.step} · {cap.tab}
                  </div>
                  <h3 className="mt-2 text-xl md:text-2xl font-display font-medium text-[var(--text-primary)]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-[var(--text-secondary)] leading-relaxed max-w-xl">
                    {cap.desc}
                  </p>
                  <div className="mt-6">{cap.component}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. DARK USE CASES / SOLUTIONS SWITCHER */}
      <section className="bg-[#0B0A09] text-white border-b border-[#24201E]">
        <div className="arch-container-dark px-5 md:px-10 py-20 md:py-28">
          <div className="text-center max-w-2xl mx-auto">
            <SectionBadge label="USE CASES" dark />
            <h2 className="mt-5 text-3xl md:text-[44px] font-display font-medium tracking-[-0.03em] leading-[1.12] text-white text-balance">
              Who it&apos;s for, and what they ship
            </h2>
          </div>

          {/* Interactive Tabs */}
          <div
            role="tablist"
            aria-label="Solution tracks"
            className="mt-10 grid grid-cols-2 sm:grid-cols-5 border-t border-b border-white/10"
          >
            {SOLUTION_TRACKS.map((track, idx) => {
              const isSelected = activeTrack === idx;
              return (
                <button
                  key={track.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveTrack(idx)}
                  className={`py-4 px-3 text-xs font-mono uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${
                    isSelected
                      ? "border-white text-white bg-white/[0.04]"
                      : "border-transparent text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  {track.label}
                </button>
              );
            })}
          </div>

          <RulerDivider dark />

          {/* Active Track Panel */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between p-6 md:p-8 rounded-2xl border border-white/10 bg-[#12100F]">
              <div>
                <div className="text-xs font-mono text-neutral-400">
                  {currentTrack.productName}
                </div>
                <h3 className="mt-3 text-2xl md:text-3xl font-display font-medium text-white leading-snug">
                  {currentTrack.headline}
                </h3>
                <p className="mt-4 text-[15px] text-neutral-300 leading-relaxed">
                  {currentTrack.description}
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-neutral-300">
                  {currentTrack.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-mono text-neutral-400">
                  {currentTrack.architectureNote}
                </span>
                <Link
                  to={`/solutions#${currentTrack.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white hover:underline"
                >
                  <span>Deep Dive</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative rounded-2xl border border-white/10 overflow-hidden min-h-[320px]">
              <SafeImage
                src={ASSETS.puneWorkspace}
                alt="LadeStack Pune developer studio"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-black/75 backdrop-blur-md p-4">
                <div className="text-[11px] font-mono text-neutral-400">
                  Example Command · {currentTrack.productName}
                </div>
                <div className="mt-1 text-sm font-mono text-white">
                  &gt; {currentTrack.promptExample}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DARK HIGH-CONTRAST VALUE & FOUNDER STATS */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-16 md:py-24">
          <div className="rounded-2xl bg-[#0E0B0A] text-white border border-white/10 p-6 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <SectionBadge label="ENGINEERING PHILOSOPHY" dark />
                <h2 className="mt-4 text-3xl md:text-[40px] font-display font-medium tracking-[-0.03em] leading-[1.12] text-white">
                  Engineering rigor. Design clarity. Zero friction.
                </h2>
                <p className="mt-4 text-[15px] text-neutral-300 leading-relaxed max-w-xl">
                  {FOUNDER_PROFILE.philosophy}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div>
                  <div className="text-2xl md:text-3xl font-display font-semibold tabular-nums">
                    100%
                  </div>
                  <div className="mt-1 text-xs font-mono text-neutral-400">
                    Client-Side Privacy
                  </div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-display font-semibold tabular-nums">
                    7+
                  </div>
                  <div className="mt-1 text-xs font-mono text-neutral-400">
                    Shipped Products
                  </div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-display font-semibold tabular-nums">
                    9
                  </div>
                  <div className="mt-1 text-xs font-mono text-neutral-400">
                    Languages Supported
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-white/15 bg-[#161312] p-6 space-y-4">
              <div className="flex items-center gap-4">
                <SafeImage
                  src={ASSETS.founderPortrait}
                  alt="Girish Balaso Lade portrait"
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div>
                  <div className="text-base font-display font-medium text-white">
                    {FOUNDER_PROFILE.fullName}
                  </div>
                  <div className="text-xs font-mono text-neutral-400">
                    Founder, LadeStack · Pune
                  </div>
                </div>
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed">
                &ldquo;Mechanical engineering trained me to respect tolerances and eliminate wasted motion. Every LadeStack app applies that exact discipline to browser software.&rdquo;
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white hover:underline"
              >
                <span>Read Founder Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS 3-COLUMN GRID */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-20 md:py-28">
          <div className="max-w-2xl">
            <SectionBadge label="HOW IT WORKS" />
            <h2 className="mt-5 text-3xl md:text-[44px] font-display font-medium tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)] text-balance">
              LadeStack runs locally, executes fast, and shows the source behind every result
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 border border-[var(--border-subtle)] rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
            <div className="p-7 bg-[var(--bg-primary)] space-y-5">
              <div className="h-32 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center">
                <Code2 className="w-8 h-8 text-[var(--text-primary)] opacity-80" />
              </div>
              <div>
                <h3 className="text-lg font-display font-medium text-[var(--text-primary)]">
                  01. Zero-Account Launch
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                  Open any utility—from GB Coder to LS PDF—and begin working immediately without sign-up gates.
                </p>
              </div>
            </div>

            <div className="p-7 bg-[var(--bg-primary)] space-y-5">
              <div className="h-32 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center">
                <Cpu className="w-8 h-8 text-[var(--text-primary)] opacity-80" />
              </div>
              <div>
                <h3 className="text-lg font-display font-medium text-[var(--text-primary)]">
                  02. On-Device Execution
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                  WebAssembly, WebContainers, and OffscreenCanvas keep compute inside your own browser threads.
                </p>
              </div>
            </div>

            <div className="p-7 bg-[var(--bg-primary)] space-y-5">
              <div className="h-32 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center">
                <ShieldCheck className="w-8 h-8 text-[var(--text-primary)] opacity-80" />
              </div>
              <div>
                <h3 className="text-lg font-display font-medium text-[var(--text-primary)]">
                  03. Inspect &amp; Export
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                  Audit formulas, view generated TypeScript, and download clean ZIPs, PDFs, or vector assets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. EXPANDABLE TESTIMONIALS CARDS */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-20 md:py-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <SectionBadge label="COMMUNITY & IMPACT" />
              <h2 className="mt-5 text-3xl md:text-[42px] font-display font-medium tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
                Trusted by builders who value speed
              </h2>
            </div>
            <Link
              to="/case-study"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] hover:underline whitespace-nowrap shrink-0"
            >
              <span>READ ALL STUDIES</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-4">
            {TESTIMONIALS.map((t, idx) => {
              const isExpanded = expandedStory === idx;
              return (
                <motion.div
                  layout
                  key={t.id}
                  transition={springDefault}
                  className={`${
                    isExpanded ? "lg:col-span-6" : "lg:col-span-3"
                  } rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 flex flex-col justify-between min-h-[290px]`}
                >
                  <div>
                    <div className="text-sm font-display font-semibold text-[var(--text-primary)]">
                      {t.brand}
                    </div>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-6 space-y-5"
                      >
                        <p className="text-[16px] md:text-[18px] font-display leading-snug text-[var(--text-primary)]">
                          &ldquo;{t.quote}&rdquo;
                        </p>
                      </motion.div>
                    )}
                  </div>

                  <div className="pt-6 flex items-end justify-between gap-4">
                    {isExpanded ? (
                      <>
                        <div>
                          <div className="text-sm font-medium text-[var(--text-primary)]">
                            {t.author}
                          </div>
                          <div className="text-xs text-[var(--text-muted)]">
                            {t.role}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-display font-semibold tabular-nums text-[var(--text-primary)]">
                            {t.metric}
                          </div>
                          <div className="text-[11px] font-mono text-[var(--text-muted)]">
                            {t.metricLabel}
                          </div>
                        </div>
                      </>
                    ) : (
                      <button
                        type="button"
                        aria-label={`Expand testimonial from ${t.brand}`}
                        onClick={() => setExpandedStory(idx)}
                        className="w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. BUILT TO SCALE + AREA CHART */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-20 md:py-24">
          <SectionBadge label="BUILT TO SCALE" />
          <h2 className="mt-5 text-3xl md:text-[42px] font-display font-medium tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
            Browser-native velocity across every tool
          </h2>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 border border-[var(--border-subtle)] rounded-xl divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
            {[
              { val: "7+", label: "Shipped public apps" },
              { val: "120K+", label: "Local utility runs" },
              { val: "99.9%", label: "Static edge uptime" },
              { val: "12+", label: "Core stack engines" },
            ].map((stat) => (
              <div key={stat.label} className="p-6">
                <div className="text-2xl md:text-3xl font-display font-semibold tabular-nums text-[var(--text-primary)]">
                  {stat.val}
                </div>
                <div className="mt-1 text-xs font-mono text-[var(--text-muted)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <ScaleAreaChart />
          </div>
        </div>
      </section>

      {/* 9. DARK SECURITY & MCP/CLI SECTION */}
      <section className="bg-[#0B0A09] text-white border-b border-[#24201E]">
        <div className="arch-container-dark px-5 md:px-10 py-20 md:py-28 space-y-16">
          <div className="text-center max-w-2xl mx-auto">
            <SectionBadge label="SECURITY & PRIVACY" dark />
            <h2 className="mt-5 text-3xl md:text-[42px] font-display font-medium tracking-[-0.03em] leading-[1.12] text-white">
              Your files stay yours
            </h2>
            <p className="mt-3 text-[15px] text-neutral-400">
              Local-first execution, zero tracking cookies, and transparent open-source architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-white/10 rounded-2xl divide-y md:divide-y-0 md:divide-x divide-white/10">
            {[
              { icon: Lock, title: "Zero Server Uploads", desc: "Files remain strictly inside browser ArrayBuffers." },
              { icon: ShieldCheck, title: "No Tracking Cookies", desc: "Zero behavioral ad trackers or invasive analytics." },
              { icon: Terminal, title: "Open Source Auditable", desc: "Inspect core utilities and templates on GitHub." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-8 text-center space-y-3">
                  <div className="w-11 h-11 mx-auto rounded-lg border border-white/15 bg-white/5 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-base font-display font-medium text-white">
                    {item.title}
                  </div>
                  <p className="text-sm text-neutral-400">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* MCP & CLI Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6 border-t border-white/10">
            <div className="lg:col-span-5 space-y-4">
              <SectionBadge label="CLI & ARCHITECTURE" dark />
              <h3 className="text-2xl md:text-3xl font-display font-medium text-white">
                Works inside the developer workflow you already use
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Scaffold browser-ready sandboxes, inspect GitHub Markdown pipelines, or connect BYOK AI coding agents cleanly.
              </p>
              <Link
                to="/integrations"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white hover:underline"
              >
                <span>Browse 12+ Integrations</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <McpTerminalMockup />
            </div>
          </div>
        </div>
      </section>

      {/* 10. CHANGELOG STRIP + FAQ */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-20 md:py-24">
          <div className="flex items-end justify-between gap-4">
            <div>
              <SectionBadge label="CHANGELOG" />
              <h2 className="mt-4 text-3xl font-display font-medium tracking-[-0.03em] text-[var(--text-primary)]">
                Always improving
              </h2>
            </div>
            <Link
              to="/changelog"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] hover:underline whitespace-nowrap"
            >
              <span>VIEW ALL</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[var(--border-subtle)] rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
            {CHANGELOG_RELEASES.map((rel) => (
              <Link
                key={rel.version}
                to="/changelog"
                className="p-6 hover:bg-[var(--bg-secondary)] transition-colors space-y-2"
              >
                <div className="text-[11px] font-mono uppercase text-[var(--text-muted)]">
                  {rel.date} · {rel.version}
                </div>
                <div className="text-base font-display font-medium text-[var(--text-primary)]">
                  {rel.title}
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {rel.summary}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-8">
            <RulerDivider />
          </div>
        </div>
      </section>

      <div id="faq">
        <FaqSection />
      </div>
    </main>
  );
}
