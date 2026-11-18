import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowLeft, ExternalLink } from "lucide-react";
import { ASSETS, CASE_STUDIES, TECH_STACK_MARQUEE } from "../data/ecosystem";
import { SafeImage, SectionBadge } from "../components/ui/Primitives";

export function CaseStudyIndexPage() {
  const featured = CASE_STUDIES[0];

  return (
    <main>
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 pt-14 pb-16">
          <SectionBadge label="CASE STUDIES" />
          <h1 className="mt-5 text-4xl md:text-[52px] font-display font-medium tracking-[-0.035em] leading-[1.08] text-[var(--text-primary)] max-w-3xl text-balance">
            Real results from practical engineering
          </h1>
          <p className="mt-4 text-[16px] text-[var(--text-secondary)] max-w-xl leading-relaxed">
            Deep architectural breakdowns into shipped LadeStack tools—from WebContainers sandboxing to zero-upload WebAssembly pipelines.
          </p>

          {/* Featured 2-Column Hero */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <Link
              to={`/case-study/${featured.slug}`}
              className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] min-h-[300px] flex items-center justify-center p-10 group"
            >
              <SafeImage
                src={ASSETS.architectBg}
                alt="GB Coder featured case study backdrop"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/45" />
              <div className="relative z-10 text-center text-white space-y-2">
                <div className="text-xs font-mono uppercase tracking-widest text-neutral-300">
                  Featured Architecture
                </div>
                <div className="text-3xl md:text-4xl font-display font-semibold">
                  {featured.product}
                </div>
                <div className="text-sm text-neutral-200 max-w-md mx-auto">
                  {featured.title}
                </div>
              </div>
            </Link>

            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] min-h-[300px] flex flex-col justify-between p-8 text-white">
              <SafeImage
                src={ASSETS.founderPortrait}
                alt="Girish Balaso Lade"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/50" />
              <div className="relative z-10 text-lg font-display font-medium leading-snug max-w-xs">
                &ldquo;Booting a full Node.js workspace went from 20 minutes of local setup to 2.4 seconds.&rdquo;
              </div>
              <div className="relative z-10">
                <div className="text-4xl font-display font-semibold tabular-nums">
                  {featured.metricValue}
                </div>
                <div className="text-xs font-mono text-neutral-300">
                  {featured.metricLabel}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logo Bar */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="arch-container px-5 md:px-10 py-6 flex flex-wrap items-center justify-between gap-6">
          {TECH_STACK_MARQUEE.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="text-sm font-display font-medium text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* All 6 Case Studies Grid */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-20">
          <h2 className="text-2xl font-display font-medium text-[var(--text-primary)]">
            All shipped case studies
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 border border-[var(--border-subtle)] rounded-2xl overflow-hidden divide-y md:divide-x divide-[var(--border-subtle)]">
            {CASE_STUDIES.map((cs) => (
              <Link
                key={cs.slug}
                to={`/case-study/${cs.slug}`}
                className="p-7 bg-[var(--bg-primary)] hover:bg-[var(--bg-secondary)] transition-colors flex flex-col justify-between gap-8 group"
              >
                <div>
                  <div className="h-36 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex flex-col items-center justify-center p-4">
                    <span className="text-xl font-display font-semibold text-[var(--text-primary)]">
                      {cs.product}
                    </span>
                    <span className="mt-1 text-xs font-mono text-[var(--text-muted)]">
                      {cs.metricValue} · {cs.metricLabel}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-display font-medium text-[var(--text-primary)] group-hover:underline">
                    {cs.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {cs.subtitle}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--text-primary)]">
                  <span>READ CASE STUDY</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export function CaseStudyDetailPage() {
  const { slug } = useParams();
  const cs = CASE_STUDIES.find((item) => item.slug === slug);

  if (!cs) {
    return (
      <main className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-6 py-28 text-center space-y-4">
          <h1 className="text-3xl font-display font-medium text-[var(--text-primary)]">
            Case study not found
          </h1>
          <Link
            to="/case-study"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-mono uppercase"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Case Studies</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 pt-12 pb-16">
          <Link
            to="/case-study"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Case Studies</span>
          </Link>

          <div className="mt-6">
            <SectionBadge label={`${cs.companyTag} · ${cs.product}`} />
            <h1 className="mt-5 text-3xl md:text-[48px] font-display font-medium tracking-[-0.03em] leading-[1.1] text-[var(--text-primary)] max-w-4xl">
              {cs.title}
            </h1>
            <p className="mt-4 text-[17px] text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              {cs.subtitle}
            </p>
          </div>

          {/* Metadata Header */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 border border-[var(--border-subtle)] rounded-xl divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)] bg-[var(--bg-secondary)]">
            <div className="p-4">
              <div className="text-[11px] font-mono uppercase text-[var(--text-muted)]">Role</div>
              <div className="mt-1 text-sm font-medium text-[var(--text-primary)]">{cs.role}</div>
            </div>
            <div className="p-4">
              <div className="text-[11px] font-mono uppercase text-[var(--text-muted)]">Timeline</div>
              <div className="mt-1 text-sm font-medium text-[var(--text-primary)]">{cs.timeline}</div>
            </div>
            <div className="p-4">
              <div className="text-[11px] font-mono uppercase text-[var(--text-muted)]">Core Outcome</div>
              <div className="mt-1 text-sm font-medium tabular-nums text-[var(--text-primary)]">
                {cs.metricValue} ({cs.metricLabel})
              </div>
            </div>
            <div className="p-4 flex items-center justify-between gap-2">
              <a
                href={cs.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-[var(--text-primary)] hover:underline"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={cs.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono uppercase text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <div>
              <h2 className="text-2xl font-display font-medium text-[var(--text-primary)]">
                Problem Statement
              </h2>
              <p className="mt-3 text-[15px] text-[var(--text-secondary)] leading-relaxed">
                {cs.problem}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-display font-medium text-[var(--text-primary)]">
                Architectural Decisions (ADR)
              </h2>
              <div className="space-y-3">
                {cs.architectureDecisions.map((adr) => (
                  <div
                    key={adr.title}
                    className="p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
                  >
                    <h3 className="text-base font-display font-medium text-[var(--text-primary)]">
                      {adr.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {adr.rationale}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-display font-medium text-[var(--text-primary)]">
                Core Implementation Pattern
              </h2>
              <pre className="mt-4 p-5 rounded-xl border border-[var(--border-subtle)] bg-[#0E0B0A] text-neutral-200 text-xs font-mono overflow-x-auto leading-relaxed">
                {cs.codeSnippet}
              </pre>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-4">
              <div className="text-xs font-mono uppercase text-[var(--text-muted)]">
                Benchmarks
              </div>
              {cs.benchmarks.map((b) => (
                <div
                  key={b.label}
                  className="pt-3 border-t border-[var(--border-subtle)] first:border-0 first:pt-0"
                >
                  <div className="text-xs font-mono text-[var(--text-muted)]">{b.label}</div>
                  <div className="text-xl font-display font-semibold tabular-nums text-[var(--text-primary)]">
                    {b.value}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">{b.detail}</div>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-3">
              <div className="text-xs font-mono uppercase text-[var(--text-muted)]">
                Stack &amp; Roadmap
              </div>
              <div className="text-xs font-mono text-[var(--text-primary)] leading-relaxed">
                {cs.stack.join(" · ")}
              </div>
              <ul className="pt-2 space-y-2 text-xs text-[var(--text-secondary)] border-t border-[var(--border-subtle)]">
                {cs.roadmap.map((r) => (
                  <li key={r}>• {r}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
