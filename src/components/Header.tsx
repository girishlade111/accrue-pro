import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Sun,
  Moon,
  Menu,
  X,
  Code2,
  FileText,
  BookOpen,
  Calculator,
  Cpu,
  ArrowRight,
  Search,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { megaMenuVariants, springSnappy } from "../lib/animations";

const SOLUTIONS_MENU = [
  {
    title: "Developer Studio",
    subtitle: "Browser-native IDE with WebContainers & Monaco",
    badge: "GB Coder",
    href: "/solutions#developer-studio",
    icon: Code2,
  },
  {
    title: "Privacy Utilities",
    subtitle: "17-in-1 on-device PDF suite via WebAssembly",
    badge: "LS PDF",
    href: "/solutions#privacy-utilities",
    icon: FileText,
  },
  {
    title: "Documentation Publishing",
    subtitle: "GitHub Markdown book generator with KaTeX",
    badge: "MD2PDF",
    href: "/solutions#doc-publishing",
    icon: BookOpen,
  },
  {
    title: "Regional Calculations",
    subtitle: "State-aware Indian land unit conversion engine",
    badge: "Bharat Land",
    href: "/solutions#regional-math",
    icon: Calculator,
  },
  {
    title: "AI Engineering",
    subtitle: "BYOK multi-model coding agents and workflows",
    badge: "LadeStack AI",
    href: "/solutions#ai-engineering",
    icon: Cpu,
  },
];

const COMPANY_LEFT = [
  { label: "About", href: "/about", desc: "Founder journey & principles" },
  { label: "Blog", href: "/blogs", desc: "Technical essays & architecture" },
  { label: "Collaboration", href: "/about#collaboration", desc: "Open roles & advisory" },
  { label: "Contact", href: "/contact", desc: "Start a product conversation" },
];

const COMPANY_RIGHT = [
  { label: "Changelog", href: "/changelog", desc: "Release timeline & updates" },
  { label: "Waitlist", href: "/waitlist", desc: "Next-gen tool early access" },
  { label: "Integrations", href: "/integrations", desc: "Core runtime & stack matrix" },
  { label: "Privacy Policy", href: "/privacy-policy", desc: "Local-first data commitments" },
];

export function BrandMatrixLogo() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="1.5" y="1.5" width="3.5" height="3.5" rx="0.8" fill="currentColor" />
      <rect x="7.25" y="1.5" width="3.5" height="3.5" rx="0.8" fill="currentColor" opacity="0.4" />
      <rect x="13" y="1.5" width="3.5" height="3.5" rx="0.8" fill="currentColor" />
      <rect x="1.5" y="7.25" width="3.5" height="3.5" rx="0.8" fill="currentColor" />
      <rect x="7.25" y="7.25" width="3.5" height="3.5" rx="0.8" fill="currentColor" />
      <rect x="13" y="7.25" width="3.5" height="3.5" rx="0.8" fill="currentColor" opacity="0.4" />
      <rect x="1.5" y="13" width="3.5" height="3.5" rx="0.8" fill="currentColor" opacity="0.4" />
      <rect x="7.25" y="13" width="3.5" height="3.5" rx="0.8" fill="currentColor" />
      <rect x="13" y="13" width="3.5" height="3.5" rx="0.8" fill="currentColor" />
    </svg>
  );
}

export function Header({ onOpenSearch }: { onOpenSearch: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState<"solutions" | "company" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimeout = useRef<number | null>(null);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleEnter = (menu: "solutions" | "company") => {
    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
    setActiveMenu(menu);
  };

  const handleLeave = () => {
    closeTimeout.current = window.setTimeout(() => setActiveMenu(null), 150);
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[var(--glass-bg)] border-b border-[var(--border-subtle)]">
      <div className="max-w-[1240px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-[17px] font-display font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] rounded-md px-1"
        >
          <BrandMatrixLogo />
          <span>LadeStack</span>
        </Link>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-7 text-xs font-mono uppercase tracking-[0.06em] text-[var(--text-secondary)]"
        >
          <Link
            to="/product"
            className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Product
          </Link>

          <div
            className="relative"
            onMouseEnter={() => handleEnter("solutions")}
            onMouseLeave={handleLeave}
          >
            <button
              type="button"
              aria-expanded={activeMenu === "solutions"}
              onClick={() =>
                setActiveMenu(activeMenu === "solutions" ? null : "solutions")
              }
              className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 py-2 uppercase"
            >
              <span>Solutions</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeMenu === "solutions" ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {activeMenu === "solutions" && (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={megaMenuVariants}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[560px]"
                >
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-xl p-4 grid grid-cols-1 gap-1.5">
                    {SOLUTIONS_MENU.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.title}
                          to={item.href}
                          className="flex items-start gap-3.5 p-2.5 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors group"
                        >
                          <div className="w-8 h-8 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center shrink-0 text-[var(--text-primary)]">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[13px] font-sans font-medium normal-case tracking-normal text-[var(--text-primary)]">
                                {item.title}
                              </span>
                              <span className="text-[11px] font-mono normal-case text-[var(--text-muted)]">
                                {item.badge}
                              </span>
                            </div>
                            <p className="text-xs font-sans normal-case tracking-normal text-[var(--text-secondary)] mt-0.5">
                              {item.subtitle}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                    <div className="pt-2 mt-1 border-t border-[var(--border-subtle)] flex items-center justify-between px-2">
                      <span className="text-[11px] font-mono normal-case text-[var(--text-muted)]">
                        7+ privacy-first browser utilities
                      </span>
                      <Link
                        to="/solutions"
                        className="inline-flex items-center gap-1 text-xs font-sans font-medium normal-case tracking-normal text-[var(--text-primary)] hover:underline"
                      >
                        <span>All solutions</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/case-study"
            className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Case Study
          </Link>

          <Link
            to="/pricing"
            className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Pricing
          </Link>

          <div
            className="relative"
            onMouseEnter={() => handleEnter("company")}
            onMouseLeave={handleLeave}
          >
            <button
              type="button"
              aria-expanded={activeMenu === "company"}
              onClick={() =>
                setActiveMenu(activeMenu === "company" ? null : "company")
              }
              className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 py-2 uppercase"
            >
              <span>Company</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeMenu === "company" ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {activeMenu === "company" && (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={megaMenuVariants}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[620px]"
                >
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-xl p-5 grid grid-cols-12 gap-5">
                    <div className="col-span-4 space-y-1">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] px-2 pb-1">
                        Explore
                      </div>
                      {COMPANY_LEFT.map((item) => (
                        <Link
                          key={item.label}
                          to={item.href}
                          className="block p-2 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors"
                        >
                          <div className="text-[13px] font-sans font-medium normal-case tracking-normal text-[var(--text-primary)]">
                            {item.label}
                          </div>
                          <div className="text-[11px] font-sans normal-case tracking-normal text-[var(--text-muted)]">
                            {item.desc}
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div className="col-span-4 space-y-1">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] px-2 pb-1">
                        Platform
                      </div>
                      {COMPANY_RIGHT.map((item) => (
                        <Link
                          key={item.label}
                          to={item.href}
                          className="block p-2 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors"
                        >
                          <div className="text-[13px] font-sans font-medium normal-case tracking-normal text-[var(--text-primary)]">
                            {item.label}
                          </div>
                          <div className="text-[11px] font-sans normal-case tracking-normal text-[var(--text-muted)]">
                            {item.desc}
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div className="col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                          What&apos;s New
                        </span>
                        <h4 className="mt-1.5 text-sm font-display font-medium normal-case tracking-normal text-[var(--text-primary)]">
                          GB Coder v2.4
                        </h4>
                        <p className="mt-1 text-xs font-sans normal-case tracking-normal text-[var(--text-secondary)] leading-relaxed">
                          Upgraded WebContainers runtime, ANSI terminal, and instant ZIP export.
                        </p>
                      </div>
                      <Link
                        to="/changelog"
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono font-medium normal-case text-[var(--text-primary)] hover:underline"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Zone 3: Action Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open command search"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-focus)] transition-colors whitespace-nowrap shrink-0"
          >
            <Search className="w-3.5 h-3.5" />
            <span>⌘K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            className="w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors shrink-0"
          >
            <motion.span
              key={theme}
              initial={{ rotate: -90, scale: 0.7, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={springSnappy}
              className="flex items-center justify-center"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </motion.span>
          </button>

          <Link
            to="/case-study"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-mono font-medium uppercase tracking-wider hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            <span>Explore Work</span>
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]"
          >
            <div className="px-5 py-6 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "Home", to: "/" },
                  { label: "Product", to: "/product" },
                  { label: "Solutions", to: "/solutions" },
                  { label: "Case Study", to: "/case-study" },
                  { label: "Pricing", to: "/pricing" },
                  { label: "About", to: "/about" },
                  { label: "Integrations", to: "/integrations" },
                  { label: "Changelog", to: "/changelog" },
                  { label: "Blogs", to: "/blogs" },
                  { label: "Waitlist", to: "/waitlist" },
                  { label: "Contact", to: "/contact" },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="px-3 py-2.5 rounded-lg border border-[var(--border-subtle)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="pt-2 flex items-center gap-3">
                <a
                  href="https://github.com/girishlade111"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center px-4 py-2.5 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-mono uppercase tracking-wider"
                >
                  View GitHub
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenSearch();
                  }}
                  className="px-4 py-2.5 rounded-lg border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)]"
                >
                  Search
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
