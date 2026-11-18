import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, X, FileText, Code2, Compass } from "lucide-react";
import { CASE_STUDIES, BLOG_ARTICLES, PRODUCTS } from "../data/ecosystem";
import { springSnappy } from "../lib/animations";

interface PaletteEntry {
  id: string;
  label: string;
  category: string;
  to: string;
  external?: boolean;
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  const entries: PaletteEntry[] = useMemo(() => {
    const pages: PaletteEntry[] = [
      { id: "p-home", label: "Home Overview", category: "Page", to: "/" },
      { id: "p-product", label: "Product Architecture", category: "Page", to: "/product" },
      { id: "p-solutions", label: "Solutions & Tracks", category: "Page", to: "/solutions" },
      { id: "p-cases", label: "Case Studies Index", category: "Page", to: "/case-study" },
      { id: "p-pricing", label: "Pricing & Engagement", category: "Page", to: "/pricing" },
      { id: "p-about", label: "About Girish Lade", category: "Page", to: "/about" },
      { id: "p-integrations", label: "Tech Stack & Integrations", category: "Page", to: "/integrations" },
      { id: "p-changelog", label: "Release Changelog", category: "Page", to: "/changelog" },
      { id: "p-blogs", label: "Engineering Blogs", category: "Page", to: "/blogs" },
      { id: "p-waitlist", label: "Next-Gen Waitlist", category: "Page", to: "/waitlist" },
      { id: "p-contact", label: "Contact Girish", category: "Page", to: "/contact" },
    ];
    const products = PRODUCTS.map((p) => ({
      id: `prod-${p.id}`,
      label: `${p.name} — ${p.tagline}`,
      category: "Product",
      to: p.url,
      external: true,
    }));
    const cases = CASE_STUDIES.map((c) => ({
      id: `case-${c.slug}`,
      label: `${c.product}: ${c.title}`,
      category: "Case Study",
      to: `/case-study/${c.slug}`,
    }));
    const blogs = BLOG_ARTICLES.map((b) => ({
      id: `blog-${b.slug}`,
      label: b.title,
      category: "Article",
      to: `/blogs/${b.slug}`,
    }));
    return [...pages, ...products, ...cases, ...blogs];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 9);
    return entries
      .filter(
        (e) =>
          e.label.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [entries, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      }
      if (!open) return;
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        handleSelect(filtered[selectedIndex]);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  const handleSelect = (entry: PaletteEntry) => {
    onClose();
    setQuery("");
    if (entry.external) {
      window.open(entry.to, "_blank", "noopener,noreferrer");
    } else {
      navigate(entry.to);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette search"
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={springSnappy}
            className="relative z-10 w-full max-w-xl rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
              <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, case studies, routes, or articles..."
                aria-label="Search ecosystem"
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--text-muted)]">
                  No matching tools or pages for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((entry, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => handleSelect(entry)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                        active
                          ? "bg-[var(--bg-tertiary)] text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {entry.category === "Product" ? (
                          <Code2 className="w-4 h-4 shrink-0 opacity-70" />
                        ) : entry.category === "Article" ? (
                          <FileText className="w-4 h-4 shrink-0 opacity-70" />
                        ) : (
                          <Compass className="w-4 h-4 shrink-0 opacity-70" />
                        )}
                        <span className="text-sm font-medium truncate">
                          {entry.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[11px] font-mono text-[var(--text-muted)]">
                          {entry.category}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-50" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <span>Navigate with ↑↓ · Enter to open</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
