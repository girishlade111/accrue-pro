import React from "react";
import { CHANGELOG_RELEASES } from "../data/ecosystem";
import { SectionBadge } from "../components/ui/Primitives";
import {
  GbCoderMockup,
  LandConverterMockup,
  LsPdfMockup,
  Md2PdfMockup,
} from "../components/InteractiveShowcase";

export function ChangelogPage() {
  const renderVisual = (type: string) => {
    switch (type) {
      case "gb-coder":
        return <GbCoderMockup />;
      case "ls-pdf":
        return <LsPdfMockup />;
      case "md2pdf":
        return <Md2PdfMockup />;
      default:
        return <LandConverterMockup />;
    }
  };

  return (
    <main>
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 pt-14 pb-16">
          <SectionBadge label="UPDATE" />
          <h1 className="mt-5 text-4xl md:text-[52px] font-display font-medium tracking-[-0.035em] text-[var(--text-primary)]">
            Changelog
          </h1>
          <p className="mt-3 text-sm font-mono text-[var(--text-muted)]">
            Last Updated: September 24, 2026
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-16 divide-y divide-[var(--border-subtle)]">
          {CHANGELOG_RELEASES.map((release) => (
            <article
              key={release.version}
              className="py-14 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-1.5">
                <div className="text-lg font-display font-medium text-[var(--text-primary)]">
                  {release.monthLabel}
                </div>
                <div className="text-xs font-mono uppercase text-[var(--text-muted)]">
                  RELEASE: {release.version}
                </div>
                <div className="text-xs font-mono text-[var(--text-muted)]">
                  {release.date}
                </div>
              </div>

              <div className="lg:col-span-8 space-y-6">
                <div className="p-4 md:p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                  {renderVisual(release.visualType)}
                </div>

                <div>
                  <h2 className="text-2xl font-display font-medium text-[var(--text-primary)]">
                    {release.title}
                  </h2>
                  <p className="mt-2 text-[15px] text-[var(--text-secondary)] leading-relaxed">
                    {release.summary}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
                    {release.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--text-primary)] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
