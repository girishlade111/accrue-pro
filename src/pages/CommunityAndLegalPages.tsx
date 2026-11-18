import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import confetti from "canvas-confetti";
import { toast } from "sonner";
import { ArrowLeft, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { ASSETS, FOUNDER_PROFILE } from "../data/ecosystem";
import { computeCountdown, validateEmail } from "../lib/domain";
import { SafeImage, SectionBadge } from "../components/ui/Primitives";

// 1. Waitlist Page (/waitlist)
export function WaitlistPage() {
  const [targetMs] = useState(
    () => Date.now() + (58 * 86400 + 15 * 3600 + 50 * 60 + 7) * 1000
  );
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(2318);

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const parts = computeCountdown(targetMs, nowMs);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setJoined(true);
    setCount((c) => c + 1);
    toast.success("You are on the LadeStack early access waitlist.");
    try {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    } catch {
      // ignore headless canvas errors
    }
  };

  return (
    <main className="bg-[#0B0A09] text-white border-b border-[#24201E]">
      <div className="arch-container-dark relative overflow-hidden px-5 md:px-10 py-24 md:py-32 text-center">
        <div className="absolute inset-0 pointer-events-none">
          <SafeImage
            src={ASSETS.heroDark}
            alt="Metallic dark waves"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto space-y-8">
          <SectionBadge label="LAUNCHING SOON" dark />
          <h1 className="text-4xl md:text-[54px] font-display font-medium tracking-[-0.035em] leading-[1.08] text-white text-balance">
            Join the waitlist for next-generation LadeStack tools
          </h1>
          <p className="text-[16px] text-neutral-300 max-w-lg mx-auto">
            Get early access to collaborative GB Coder workspaces, local OCR pipelines, and multi-model AI templates.
          </p>

          {/* 4 Glassmorphic Countdown Blocks */}
          <div className="grid grid-cols-4 gap-3 max-w-lg mx-auto">
            {[
              { value: parts.days, label: "DAYS" },
              { value: parts.hours, label: "HOURS" },
              { value: parts.minutes, label: "MINUTES" },
              { value: parts.seconds, label: "SECONDS" },
            ].map((block) => (
              <div
                key={block.label}
                className="p-4 rounded-xl border border-white/15 bg-black/60 backdrop-blur-md"
              >
                <div className="text-2xl md:text-4xl font-display font-semibold tabular-nums text-white">
                  {block.value}
                </div>
                <div className="mt-1 text-[10px] font-mono tracking-widest text-neutral-400">
                  {block.label}
                </div>
              </div>
            ))}
          </div>

          {/* Email Form */}
          {joined ? (
            <div className="max-w-md mx-auto p-4 rounded-xl border border-white/20 bg-white/10 text-sm text-white flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirmed for {email}. Check your inbox near launch.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-2">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  aria-label="Waitlist email address"
                  className="flex-1 px-4 py-3 rounded-lg border border-white/20 bg-black/60 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-lg bg-white text-black text-xs font-mono font-medium uppercase tracking-wider hover:bg-neutral-200 transition-colors whitespace-nowrap"
                >
                  JOIN WAITLIST
                </button>
              </div>
              {error && (
                <p className="text-xs text-red-400 text-left">{error}</p>
              )}
            </form>
          )}

          {/* Overlapping Avatars + Count */}
          <div className="flex items-center justify-center gap-3 text-xs text-neutral-300">
            <div className="flex -space-x-2">
              <SafeImage
                src={ASSETS.founderPortrait}
                alt="Girish Balaso Lade avatar"
                className="w-7 h-7 rounded-full border border-black object-cover"
              />
              <span className="w-7 h-7 rounded-full border border-black bg-neutral-700 text-white text-[10px] font-mono flex items-center justify-center">
                RD
              </span>
              <span className="w-7 h-7 rounded-full border border-black bg-neutral-800 text-white text-[10px] font-mono flex items-center justify-center">
                AK
              </span>
            </div>
            <span className="tabular-nums">
              {count.toLocaleString()}+ developers and creators already joined
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}

// 2. Contact Page (/contact)
export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Product Collaboration");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please provide a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please share at least a brief message (10+ characters).");
      return;
    }
    setError("");
    setSubmitted(true);
    toast.success("Message received. Girish will respond shortly.");
  };

  return (
    <main className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="arch-container px-5 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <SectionBadge label="CONTACT" />
            <h1 className="text-4xl font-display font-medium tracking-[-0.03em] text-[var(--text-primary)]">
              Let&apos;s build something practical
            </h1>
            <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">
              Reach out for custom MVP development, design systems consulting, or questions about the LadeStack ecosystem.
            </p>

            <div className="space-y-4 pt-4 border-t border-[var(--border-subtle)]">
              <div className="flex items-center gap-3 text-sm text-[var(--text-primary)]">
                <Mail className="w-4 h-4 text-[var(--text-muted)]" />
                <a href={`mailto:${FOUNDER_PROFILE.email}`} className="font-mono hover:underline">
                  {FOUNDER_PROFILE.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                <MapPin className="w-4 h-4 text-[var(--text-muted)]" />
                <span>{FOUNDER_PROFILE.location}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-4">
                <CheckCircle2 className="w-8 h-8 text-[var(--text-primary)]" />
                <h2 className="text-2xl font-display font-medium text-[var(--text-primary)]">
                  Thanks, {name}
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  Your inquiry regarding &ldquo;{subject}&rdquo; has been logged for {email}. You can also write directly to {FOUNDER_PROFILE.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="px-4 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-mono uppercase text-[var(--text-primary)]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-6 md:p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-mono text-[var(--text-muted)]">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Girish Lade"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-focus)]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-mono text-[var(--text-muted)]">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-focus)]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-mono text-[var(--text-muted)]">
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-focus)]"
                  >
                    <option>Product Collaboration</option>
                    <option>Professional MVP Build</option>
                    <option>Architecture Advisory</option>
                    <option>Feedback on LadeStack Tool</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-mono text-[var(--text-muted)]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, timeline, or feedback..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-focus)]"
                  />
                </div>

                {error && <p className="text-xs text-red-500">{error}</p>}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-mono uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  <span>SEND MESSAGE</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

// 3. Legal Pages
function LegalLayout({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <main className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="arch-container px-5 md:px-10 py-16 md:py-24">
        <div className="max-w-2xl mx-auto">
          <div className="text-center space-y-4 pb-12 border-b border-[var(--border-subtle)]">
            <SectionBadge label="POLICY" />
            <h1 className="text-4xl md:text-[48px] font-display font-medium tracking-[-0.03em] text-[var(--text-primary)]">
              {title}
            </h1>
            <p className="text-xs font-mono text-[var(--text-muted)]">
              Last Updated: {updated}
            </p>
          </div>

          <div className="mt-12 space-y-10">
            {sections.map((s) => (
              <section key={s.heading} className="space-y-2.5">
                <h2 className="text-xl font-display font-medium text-[var(--text-primary)]">
                  {s.heading}
                </h2>
                <p className="text-[15px] text-[var(--text-secondary)] leading-[1.7]">
                  {s.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="April 15, 2026"
      sections={[
        {
          heading: "Local-First Data Handling",
          body: "LadeStack applications including LS PDF, GB Coder, Swift Resume, and LS Image Compressor execute directly inside your browser. Files you open or process stay inside your device memory and IndexedDB storage—zero files are uploaded to external servers.",
        },
        {
          heading: "Information You Voluntarily Share",
          body: "If you submit the Contact or Waitlist forms, we collect only the name and email address you explicitly provide in order to respond to your request or share release updates.",
        },
        {
          heading: "Your Rights & Contact",
          body: "You may clear local browser storage at any time, or request deletion of any correspondence by emailing admin@ladestack.in.",
        },
      ]}
    />
  );
}

export function TermsConditionsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      updated="April 15, 2026"
      sections={[
        {
          heading: "Open Utilities & Acceptable Use",
          body: "Public utilities across ladestack.in are provided free of charge for educational, personal, and commercial productivity workflows.",
        },
        {
          heading: "Open Source Licensing",
          body: "Public repositories published under github.com/girishlade111 are governed by their respective MIT or open-source licenses.",
        },
        {
          heading: "Client Engagements",
          body: "Bespoke MVP development and architecture retainers are scoped via separate written milestones and intellectual property transfer agreements.",
        },
      ]}
    />
  );
}

export function CookiePolicyPage() {
  return (
    <LegalLayout
      title="Cookie Policy"
      updated="April 15, 2026"
      sections={[
        {
          heading: "Zero Tracking Cookies",
          body: "LadeStack operates strictly without third-party advertising trackers, cross-site profiling pixels, or behavioral analytics cookies.",
        },
        {
          heading: "Essential Local Preferences",
          body: "We store only lightweight local preferences (such as your chosen Light or Dark color theme and local workspace drafts) using browser localStorage and IndexedDB.",
        },
      ]}
    />
  );
}

// 4. 404 Page
export function NotFoundPage() {
  return (
    <main className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="arch-container px-5 md:px-10 py-32 text-center space-y-5">
        <SectionBadge label="404" />
        <h1 className="text-4xl md:text-[56px] font-display font-medium tracking-[-0.035em] text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="text-[15px] text-[var(--text-secondary)]">
          We&apos;re thinking this isn&apos;t the route you want...
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-mono uppercase tracking-wider"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO HOME</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
