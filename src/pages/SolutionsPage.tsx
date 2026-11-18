import React, { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { SOLUTION_TRACKS } from "../data/ecosystem";
import { SectionBadge, FaqSection } from "../components/ui/Primitives";
import {
  GbCoderMockup,
  LsPdfMockup,
  Md2PdfMockup,
  LandConverterMockup,
  McpTerminalMockup,
} from "../components/InteractiveShowcase";

export function SolutionsPage() {
  const [selectedId, setSelectedId] = useState(SOLUTION_TRACKS[0].id);

  const renderInteractive = (id: string) => {
    switch (id) {
      case "developer-studio":
        return <GbCoderMockup />;
      case "privacy-utilities":
        return <LsPdfMockup />;
      case "doc-publishing":
        return <Md2PdfMockup />;
      case "regional-math":
        return <LandConverterMockup />;
      default:
        return <McpTerminalMockup />;
    }
  };

  return (
    <main>
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 pt-14 pb-16">
          <SectionBadge label="SOLUTIONS" />
          <h1 className="mt-5 text-4xl md:text-[52px] font-display font-medium tracking-[-0.035em] leading-[1.08] text-[var(--text-primary)] max-w-3xl text-balance">
            Purpose-built tracks for developers, writers, and analysts
          </h1>
          <p className="mt-4 text-[16px] text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Five focused solution pillars across browser sandboxing, on-device document processing, Markdown publishing, regional calculation, and AI engineering.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {SOLUTION_TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => setSelectedId(track.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono uppercase tracking-wider border transition-colors ${
                  selectedId === track.id
                    ? "bg-[var(--text-primary)] text-[var(--bg-primary)] border-[var(--text-primary)]"
                    : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                }`}
              >
                {track.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-16 space-y-12">
          {SOLUTION_TRACKS.map((track, idx) => (
            <div
              key={track.id}
              id={track.id}
              className={`p-6 md:p-10 rounded-2xl border transition-colors grid grid-cols-1 lg:grid-cols-12 gap-8 items-start ${
                selectedId === track.id
                  ? "border-[var(--border-focus)] bg-[var(--bg-secondary)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-primary)]"
              }`}
            >
              <div className="lg:col-span-6 space-y-4">
                <div className="text-xs font-mono text-[var(--text-muted)]">
                  0{idx + 1}. {track.productName}
                </div>
                <h2 className="text-2xl md:text-3xl font-display font-medium text-[var(--text-primary)]">
                  {track.headline}
                </h2>
                <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">
                  {track.description}
                </p>
                <ul className="space-y-2 pt-2">
                  {track.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-[var(--text-primary)]">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-[var(--text-secondary)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4">
                  <a
                    href={track.productUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-mono uppercase tracking-wider"
                  >
                    <span>Launch {track.productName}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">{renderInteractive(track.id)}</div>
            </div>
          ))}
        </div>
      </section>

      <FaqSection />
    </main>
  );
}
