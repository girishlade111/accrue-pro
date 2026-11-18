import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Search, ArrowLeft } from "lucide-react";
import { BLOG_ARTICLES, FOUNDER_PROFILE, ASSETS } from "../data/ecosystem";
import { filterCatalogItems } from "../lib/domain";
import { SafeImage, SectionBadge } from "../components/ui/Primitives";

export function BlogsPage() {
  const [category, setCategory] = useState("ALL");
  const [query, setQuery] = useState("");
  const categories = ["ALL", "Engineering", "Architecture", "Design Systems"];

  const filtered = filterCatalogItems(BLOG_ARTICLES, query, category);

  return (
    <main>
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 pt-14 pb-16">
          <SectionBadge label="BLOG & INSIGHTS" />
          <h1 className="mt-5 text-4xl md:text-[52px] font-display font-medium tracking-[-0.035em] text-[var(--text-primary)]">
            Insights &amp; Resources
          </h1>
          <p className="mt-3 text-[16px] text-[var(--text-secondary)] max-w-xl">
            Engineering notes, architectural trade-offs, and design system essays from building the LadeStack ecosystem.
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[var(--border-subtle)]">
            <h2 className="text-xl font-display font-medium text-[var(--text-primary)]">
              Recent posts
            </h2>

            <div className="flex flex-wrap items-center gap-3">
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

              <div className="relative w-full sm:w-56">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles..."
                  aria-label="Search blog articles"
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--border-focus)]"
                />
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 text-center text-sm text-[var(--text-muted)]">
              No articles matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[var(--border-subtle)] rounded-2xl overflow-hidden divide-y md:divide-x divide-[var(--border-subtle)]">
              {filtered.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blogs/${post.slug}`}
                  className="p-7 bg-[var(--bg-primary)] hover:bg-[var(--bg-secondary)] transition-colors flex flex-col justify-between gap-6 group"
                >
                  <div>
                    <div className="h-32 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 flex items-end justify-between">
                      <span className="text-[11px] font-mono uppercase text-[var(--text-muted)]">
                        {post.category}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-display font-medium text-[var(--text-primary)] group-hover:underline leading-snug">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {post.summary}
                    </p>
                  </div>

                  <div className="text-xs font-mono text-[var(--text-muted)] pt-3 border-t border-[var(--border-subtle)]">
                    {post.date} · {post.tags.join(" · ")}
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

export function BlogDetailPage() {
  const { slug } = useParams();
  const post = BLOG_ARTICLES.find((b) => b.slug === slug);

  if (!post) {
    return (
      <main className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-6 py-28 text-center space-y-4">
          <h1 className="text-3xl font-display font-medium text-[var(--text-primary)]">
            Article not found
          </h1>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-mono uppercase"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Blog</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="arch-container px-5 md:px-10 py-14">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Articles</span>
          </Link>

          <div className="mt-6 max-w-3xl space-y-4">
            <div className="text-xs font-mono text-[var(--text-muted)]">
              {post.category} · {post.date} · {post.readTime}
            </div>
            <h1 className="text-3xl md:text-[44px] font-display font-medium tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
              {post.title}
            </h1>
            <p className="text-[17px] text-[var(--text-secondary)] leading-relaxed">
              {post.summary}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <article className="lg:col-span-8 space-y-8">
              {post.sections.map((sec) => (
                <div key={sec.heading} className="space-y-3">
                  <h2 className="text-2xl font-display font-medium text-[var(--text-primary)]">
                    {sec.heading}
                  </h2>
                  <p className="text-[16px] text-[var(--text-secondary)] leading-[1.75]">
                    {sec.body}
                  </p>
                  {sec.code && (
                    <pre className="p-5 rounded-xl bg-[#0E0B0A] text-neutral-200 text-xs font-mono overflow-x-auto border border-[var(--border-subtle)]">
                      {sec.code}
                    </pre>
                  )}
                </div>
              ))}
            </article>

            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-3">
                <div className="text-xs font-mono uppercase text-[var(--text-muted)]">
                  Table of Contents
                </div>
                <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                  {post.sections.map((sec) => (
                    <li key={sec.heading}>• {sec.heading}</li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center gap-3.5">
                <SafeImage
                  src={ASSETS.founderPortrait}
                  alt={FOUNDER_PROFILE.fullName}
                  className="w-12 h-12 rounded-full object-cover shrink-0"
                />
                <div>
                  <div className="text-sm font-display font-medium text-[var(--text-primary)]">
                    {FOUNDER_PROFILE.fullName}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    Founder, LadeStack
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
