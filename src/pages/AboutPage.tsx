import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Code2, ShieldCheck, Globe, Compass } from "lucide-react";
import { ASSETS, FOUNDER_PROFILE } from "../data/ecosystem";
import { RulerDivider, SafeImage, SectionBadge } from "../components/ui/Primitives";

export function AboutPage() {
  const timeline = [
    {
      year: "2021",
      title: "Mechanical Engineering Diploma",
      desc: "Completed Diploma in Mechanical Engineering at Fabtech Technical Campus. Learned systems thinking, tolerances, and constraint-driven engineering.",
    },
    {
      year: "2022 – 2023",
      title: "Engineering Studies at SVERI",
      desc: "Advanced engineering studies at SVERI's College of Engineering, Pandharpur while mastering TypeScript, React, and interface design systems.",
    },
    {
      year: "2024",
      title: "Founded LadeStack",
      desc: "Launched ladestack.in and shipped GB Coder—bringing Monaco Editor and WebContainers straight into browser tabs without login walls.",
    },
    {
      year: "2025 – 2026",
      title: "7+ Tools & 9 Languages",
      desc: "Expanded ecosystem across LS PDF, MD2PDF, Bharat Land Converter, Swift Resume, and LS Image Compressor with Astro i18n and AI workflows.",
    },
  ];

  const values = [
    {
      icon: Compass,
      title: "Utility before hype",
      desc: "Build software that solves concrete problems cleanly before adding complexity.",
    },
    {
      icon: ShieldCheck,
      title: "Privacy by architecture",
      desc: "Keep user documents, code, and drafts on-device via WebAssembly and IndexedDB.",
    },
    {
      icon: Globe,
      title: "Accessible by default",
      desc: "Fast Astro static shells, 9-language reach, and zero predatory paywalls.",
    },
    {
      icon: Code2,
      title: "Design clarity",
      desc: "Calm typography, disciplined whitespace, and tactile motion that respects user focus.",
    },
  ];

  const collaborations = [
    {
      role: "Frontend & Design Systems Partner",
      meta: "Pune / Remote · Product UI",
      to: "/contact",
    },
    {
      role: "Full-Stack Next.js / TypeScript MVP",
      meta: "Remote · Architecture & Build",
      to: "/contact",
    },
    {
      role: "Open Source Contributor (LadeStack)",
      meta: "GitHub · MIT Repositories",
      to: "/integrations",
    },
  ];

  return (
    <main>
      {/* Dark Metallic Hero */}
      <section className="bg-[#0B0A09] text-white border-b border-[#24201E]">
        <div className="arch-container-dark relative overflow-hidden px-5 md:px-10 py-24 md:py-32 text-center">
          <div className="absolute inset-0 pointer-events-none">
            <SafeImage
              src={ASSETS.heroDark}
              alt="Dark brushed metallic light"
              className="w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <SectionBadge label="ABOUT US" dark />
            <h1 className="text-4xl md:text-[54px] font-display font-medium tracking-[-0.035em] leading-[1.08] text-white text-balance">
              We build the software users wish they already had
            </h1>
            <p className="text-[16px] text-neutral-300">
              {FOUNDER_PROFILE.positioning}
            </p>
            <div>
              <a
                href="#collaboration"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/25 bg-white/10 text-xs font-mono uppercase tracking-wider text-white hover:bg-white/20 transition-colors"
              >
                <span>SEE COLLABORATION</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Our Story with Floating Stat Cards */}
        <div className="arch-container-dark px-5 md:px-10 py-20 border-t border-[#24201E]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-3 flex lg:justify-end">
              <div className="p-6 rounded-xl border border-white/15 bg-[#141110] text-center w-full max-w-[200px]">
                <div className="text-3xl font-display font-semibold tabular-nums text-white">
                  7+
                </div>
                <div className="mt-1 text-xs font-mono text-neutral-400">
                  Shipped browser apps
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <SectionBadge label="OUR STORY" dark />
              <p className="text-lg md:text-xl font-display leading-relaxed text-neutral-200">
                Starting in mechanical engineering taught Girish Balaso Lade that complexity is easy, while reliability under constraints is hard.
              </p>
              <p className="text-[15px] leading-relaxed text-neutral-400">
                Every day, developers and students wrestle with heavy cloud accounts, invasive PDF upload sites, and cluttered utilities. LadeStack was founded in Pune to build the opposite: clean, browser-native tools that run fast on local hardware and respect privacy by architecture.
              </p>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div className="p-6 rounded-xl border border-white/15 bg-[#141110] text-center w-full max-w-[200px]">
                <div className="text-3xl font-display font-semibold tabular-nums text-white">
                  9
                </div>
                <div className="mt-1 text-xs font-mono text-neutral-400">
                  Languages supported
                </div>
              </div>
              <div className="p-6 rounded-xl border border-white/15 bg-[#141110] text-center w-full max-w-[200px]">
                <div className="text-3xl font-display font-semibold tabular-nums text-white">
                  2021
                </div>
                <div className="mt-1 text-xs font-mono text-neutral-400">
                  Engineering foundation
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chronological Timeline */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-20">
          <SectionBadge label="TIMELINE" />
          <h2 className="mt-4 text-3xl md:text-[42px] font-display font-medium tracking-[-0.03em] text-[var(--text-primary)]">
            How we got here
          </h2>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[var(--border-subtle)] rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
            {timeline.map((item) => (
              <div key={item.year} className="p-6 space-y-2.5">
                <div className="text-xs font-mono text-[var(--text-muted)]">
                  {item.year}
                </div>
                <h3 className="text-lg font-display font-medium text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <RulerDivider />
          </div>
        </div>
      </section>

      {/* Core Values 2x2 */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-20">
          <SectionBadge label="VALUES" />
          <h2 className="mt-4 text-3xl md:text-[42px] font-display font-medium tracking-[-0.03em] text-[var(--text-primary)] max-w-xl">
            What we hold to. In the product, and in code.
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 border border-[var(--border-subtle)] rounded-2xl overflow-hidden divide-y md:divide-x divide-[var(--border-subtle)]">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="p-7 flex items-start gap-4 bg-[var(--bg-primary)]">
                  <div className="w-11 h-11 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[var(--text-primary)]" />
                  </div>
                  <div>
                    <h3 className="text-base font-display font-medium text-[var(--text-primary)]">
                      {val.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Leadership / Founder Profile */}
      <section className="bg-[#0B0A09] text-white border-b border-[#24201E]">
        <div className="arch-container-dark px-5 md:px-10 py-20">
          <SectionBadge label="FOUNDER & LEADERSHIP" dark />
          <h2 className="mt-4 text-3xl md:text-[42px] font-display font-medium tracking-[-0.03em] text-white">
            Meet the builder
          </h2>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-white/15 bg-[#141110]">
              <SafeImage
                src={ASSETS.founderPortrait}
                alt={FOUNDER_PROFILE.fullName}
                className="w-full aspect-square object-cover"
              />
              <div className="p-5">
                <div className="text-lg font-display font-medium text-white">
                  {FOUNDER_PROFILE.fullName}
                </div>
                <div className="text-xs font-mono text-neutral-400">
                  {FOUNDER_PROFILE.headline}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 p-6 md:p-8 rounded-2xl border border-white/10 bg-[#141110] space-y-6">
              <p className="text-lg text-neutral-200 leading-relaxed">
                Based in {FOUNDER_PROFILE.location}, Girish designs and ships full-stack web applications and browser-native developer utilities under LadeStack.
              </p>

              <div className="space-y-2 border-t border-white/10 pt-5">
                <div className="text-xs font-mono uppercase text-neutral-500">
                  Education &amp; Training
                </div>
                {FOUNDER_PROFILE.education.map((edu) => (
                  <div key={edu} className="text-sm text-neutral-300">
                    • {edu}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={FOUNDER_PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-white text-black text-xs font-mono uppercase"
                >
                  GitHub
                </a>
                <a
                  href={FOUNDER_PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg border border-white/20 text-white text-xs font-mono uppercase hover:bg-white/10"
                >
                  LinkedIn
                </a>
                <a
                  href={FOUNDER_PROFILE.socials.codepen}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg border border-white/20 text-white text-xs font-mono uppercase hover:bg-white/10"
                >
                  CodePen
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workspace Gallery */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-20">
          <SectionBadge label="STUDIO" />
          <h2 className="mt-4 text-3xl font-display font-medium tracking-[-0.03em] text-[var(--text-primary)]">
            Crafted in Pune
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            <div className="md:col-span-7 rounded-2xl overflow-hidden border border-[var(--border-subtle)]">
              <SafeImage
                src={ASSETS.puneWorkspace}
                alt="Pune developer workspace"
                className="w-full h-full object-cover min-h-[280px]"
              />
            </div>
            <div className="md:col-span-5 rounded-2xl overflow-hidden border border-[var(--border-subtle)] relative">
              <SafeImage
                src={ASSETS.architectBg}
                alt="Architectural lighting detail"
                className="w-full h-full object-cover min-h-[280px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex items-end p-6">
                <p className="text-sm text-white font-display">
                  Focused engineering environment built for long-form systems design and rapid iteration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collaboration Opportunities */}
      <section id="collaboration" className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-20">
          <div className="text-center max-w-xl mx-auto">
            <SectionBadge label="COLLABORATION" />
            <h2 className="mt-4 text-3xl font-display font-medium text-[var(--text-primary)]">
              Work together on what&apos;s next
            </h2>
          </div>

          <div className="mt-10 max-w-3xl mx-auto divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
            {collaborations.map((c) => (
              <Link
                key={c.role}
                to={c.to}
                className="py-5 flex items-center justify-between gap-4 hover:bg-[var(--bg-secondary)] px-3 transition-colors group"
              >
                <div>
                  <div className="text-base font-display font-medium text-[var(--text-primary)]">
                    {c.role}
                  </div>
                  <div className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
                    {c.meta}
                  </div>
                </div>
                <span className="w-9 h-9 rounded-lg border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] group-hover:bg-[var(--bg-tertiary)]">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
