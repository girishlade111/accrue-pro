import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, X, ArrowRight } from "lucide-react";
import {
  COMPARISON_GROUPS,
  PRICING_TIERS,
  TECH_STACK_MARQUEE,
  TESTIMONIALS,
} from "../data/ecosystem";
import { calculatePlanPrice } from "../lib/domain";
import { FaqSection, SectionBadge } from "../components/ui/Primitives";

export function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <main>
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 pt-14 pb-20">
          <SectionBadge label="PRICING & ENGAGEMENT" />
          <div className="mt-5 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-[52px] font-display font-medium tracking-[-0.035em] leading-[1.08] text-[var(--text-primary)]">
                Transparent engagement at any scale
              </h1>
              <p className="mt-4 text-[16px] text-[var(--text-secondary)] max-w-xl">
                Public LadeStack tools remain free forever. Choose a structured engagement tier for custom product builds or architecture advisory.
              </p>
            </div>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shrink-0">
              <button
                type="button"
                role="switch"
                aria-checked={yearly}
                aria-label="Toggle long-term engagement discount"
                onClick={() => setYearly(!yearly)}
                className={`w-10 h-5 rounded-full p-0.5 transition-colors ${
                  yearly ? "bg-[var(--text-primary)]" : "bg-neutral-300 dark:bg-neutral-700"
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-[var(--bg-primary)] transition-transform ${
                    yearly ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
              <span className="text-xs font-mono text-[var(--text-primary)] whitespace-nowrap">
                Long-term retainer (save 20%)
              </span>
            </div>
          </div>

          {/* 3-Tier Cards */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 border border-[var(--border-subtle)] rounded-2xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-subtle)]">
            {PRICING_TIERS.map((tier) => {
              const displayPrice = calculatePlanPrice(tier.baseMonthly, yearly);
              return (
                <div
                  key={tier.id}
                  className={`p-7 md:p-8 flex flex-col justify-between gap-8 ${
                    tier.highlighted
                      ? "bg-[var(--bg-secondary)]"
                      : "bg-[var(--bg-primary)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-xl font-display font-semibold text-[var(--text-primary)]">
                        {tier.name}
                      </h2>
                      {tier.badge && (
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--text-primary)] text-[var(--bg-primary)]">
                          {tier.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {tier.subtitle}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span className="text-4xl font-display font-semibold tabular-nums text-[var(--text-primary)]">
                        ${displayPrice}
                      </span>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {tier.unitLabel}
                      </span>
                    </div>

                    <Link
                      to={tier.ctaHref}
                      className={`mt-6 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors ${
                        tier.highlighted
                          ? "bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90"
                          : "border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]"
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] space-y-3">
                      <div className="text-xs font-mono uppercase text-[var(--text-muted)]">
                        What&apos;s Included
                      </div>
                      {tier.features.map((f) => (
                        <div key={f} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                          <Check className="w-4 h-4 mt-0.5 shrink-0 text-[var(--text-primary)]" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Logo Bar */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="arch-container px-5 md:px-10 py-6 flex flex-wrap items-center justify-between gap-6">
          {TECH_STACK_MARQUEE.slice(0, 6).map((item) => (
            <span key={item} className="text-sm font-display font-medium text-[var(--text-secondary)]">
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Granular Comparison Table */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-20">
          <div className="overflow-x-auto border border-[var(--border-subtle)] rounded-2xl">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]">
                <tr>
                  <th className="py-4 px-5 font-display font-medium text-[var(--text-primary)]">
                    Compare Plans
                  </th>
                  <th className="py-4 px-5 font-mono text-xs uppercase text-[var(--text-secondary)]">
                    Community
                  </th>
                  <th className="py-4 px-5 font-mono text-xs uppercase text-[var(--text-secondary)]">
                    Professional MVP
                  </th>
                  <th className="py-4 px-5 font-mono text-xs uppercase text-[var(--text-secondary)]">
                    Architecture
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {COMPARISON_GROUPS.map((group) => (
                  <React.Fragment key={group.group}>
                    <tr className="bg-[var(--bg-secondary)]/60">
                      <td
                        colSpan={4}
                        className="py-3 px-5 text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]"
                      >
                        {group.group}
                      </td>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label}>
                        <td className="py-3.5 px-5 text-[var(--text-primary)]">{row.label}</td>
                        {[row.free, row.pro, row.arch].map((cell, i) => (
                          <td key={i} className="py-3.5 px-5 font-mono text-xs text-[var(--text-secondary)]">
                            {typeof cell === "boolean" ? (
                              cell ? (
                                <Check className="w-4 h-4 text-[var(--text-primary)]" />
                              ) : (
                                <X className="w-4 h-4 opacity-40" />
                              )
                            ) : (
                              cell
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Testimonials Strip */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex flex-col justify-between gap-5"
              >
                <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">{t.author}</div>
                    <div className="text-[var(--text-muted)]">{t.role}</div>
                  </div>
                  <div className="font-mono font-semibold text-[var(--text-primary)]">
                    {t.metric}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
    </main>
  );
}
