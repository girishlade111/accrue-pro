import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Search, ArrowLeft, ArrowRight, Code2 } from "lucide-react";
import { INTEGRATIONS } from "../data/ecosystem";
import { filterCatalogItems } from "../lib/domain";
import { SectionBadge } from "../components/ui/Primitives";

export function IntegrationsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ALL");

  const categories = ["ALL", "Frontend", "Runtime", "Storage", "Infrastructure"];
  const filtered = filterCatalogItems(INTEGRATIONS, query, category);

  return (
    <main>
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 pt-14 pb-16">
          <SectionBadge label="INTEGRATIONS & STACK" />
          <h1 className="mt-5 text-4xl md:text-[52px] font-display font-medium tracking-[-0.035em] leading-[1.08] text-[var(--text-primary)] max-w-2xl">
            Connect what you already run
          </h1>
          <p className="mt-4 text-[16px] text-[var(--text-secondary)] max-w-xl">
            12+ foundational runtimes, editors, and storage engines powering LadeStack applications.
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[var(--border-subtle)]">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-mono uppercase tracking-wider transition-colors ${
                    category === cat
                      ? "bg-[var(--text-primary)] text-[var(--bg-primary)]"
                      : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stack..."
                aria-label="Search integrations"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--border-focus)]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 text-center text-sm text-[var(--text-muted)]">
              No integrations matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[var(--border-subtle)] rounded-2xl overflow-hidden divide-y md:divide-x divide-[var(--border-subtle)]">
              {filtered.map((item) => (
                <Link
                  key={item.slug}
                  to={`/integrations/${item.slug}`}
                  className="p-6 bg-[var(--bg-primary)] hover:bg-[var(--bg-secondary)] transition-colors flex flex-col justify-between gap-6 group"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-primary)]">
                        <Code2 className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">
                        {item.category}
                      </span>
                    </div>
                    <h2 className="mt-4 text-lg font-display font-medium text-[var(--text-primary)] group-hover:underline">
                      {item.name}
                    </h2>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="text-xs font-mono text-[var(--text-muted)] flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
                    <span>{item.usedIn.join(" · ")}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export function IntegrationDetailPage() {
  const { slug } = useParams();
  const item = INTEGRATIONS.find((i) => i.slug === slug);

  if (!item) {
    return (
      <main className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-6 py-28 text-center space-y-4">
          <h1 className="text-3xl font-display font-medium text-[var(--text-primary)]">
            Integration not found
          </h1>
          <Link
            to="/integrations"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-mono uppercase"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Integrations</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-16">
          <Link
            to="/integrations"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Integrations</span>
          </Link>

          <div className="mt-6 max-w-3xl space-y-4">
            <SectionBadge label={item.category} />
            <h1 className="text-4xl font-display font-medium text-[var(--text-primary)]">
              {item.name}
            </h1>
            <p className="text-[17px] text-[var(--text-secondary)] leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <h2 className="text-lg font-display font-medium text-[var(--text-primary)]">
                  Architectural Role
                </h2>
                <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.architectureSummary}
                </p>
              </div>

              <div>
                <h2 className="text-lg font-display font-medium text-[var(--text-primary)]">
                  Implementation Pattern
                </h2>
                <pre className="mt-3 p-5 rounded-xl bg-[#0E0B0A] text-neutral-200 text-xs font-mono overflow-x-auto leading-relaxed border border-[var(--border-subtle)]">
                  {item.codeExample}
                </pre>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-4 h-fit">
              <div className="text-xs font-mono uppercase text-[var(--text-muted)]">
                Active Inside
              </div>
              <ul className="space-y-2">
                {item.usedIn.map((u) => (
                  <li
                    key={u}
                    className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-sm font-medium text-[var(--text-primary)]"
                  >
                    {u}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
