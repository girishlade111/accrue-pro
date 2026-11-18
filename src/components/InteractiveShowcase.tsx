import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  FileText,
  BookOpen,
  Calculator,
  Check,
  Copy,
  Play,
  ArrowUpRight,
  Cpu,
  ShieldCheck,
} from "lucide-react";
import {
  convertLandArea,
  type IndianState,
  type LandUnit,
} from "../lib/domain";
import { springSnappy } from "../lib/animations";

// 1. Hero Interactive Workspace Card (Centerpiece on Home Hero)
export function HeroWorkspaceMockup({
  onOpenSearch,
}: {
  onOpenSearch: () => void;
}) {
  const [activePrompt, setActivePrompt] = useState(0);
  const prompts = [
    {
      query: "Boot React + TypeScript sandbox in browser",
      source: "GB Coder · WebContainers",
      answer:
        "Mounted virtual filesystem (14 files) in 2.4s. Vite dev server ready at localhost:5173 with IndexedDB autosave active.",
      metrics: [
        { label: "Boot Time", value: "2.4s" },
        { label: "Server Upload", value: "0 KB" },
        { label: "Persist", value: "IndexedDB" },
      ],
    },
    {
      query: "Compress 48-page PDF under 2 MB locally",
      source: "LS PDF · WASM Worker",
      answer:
        "Processed 48 pages entirely on-device inside Worker #2. Reduced payload from 11.4 MB to 1.8 MB (84% savings).",
      metrics: [
        { label: "Payload", value: "1.8 MB" },
        { label: "Savings", value: "84%" },
        { label: "Privacy", value: "Local Only" },
      ],
    },
    {
      query: "Convert 5 Guntha to Square Feet (Maharashtra)",
      source: "Bharat Land Converter",
      answer:
        "5 Guntha = 5,445.0000 sq ft (0.125 Acres). Formula verified: 1 Guntha = 1,089 sq ft under Maharashtra standard.",
      metrics: [
        { label: "Square Feet", value: "5,445" },
        { label: "Acres", value: "0.125" },
        { label: "Baseline", value: "MH Matrix" },
      ],
    },
  ];

  const current = prompts[activePrompt];

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-2xl overflow-hidden text-left">
      {/* Window Header */}
      <div className="px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
          <span className="ml-2 text-xs font-mono text-[var(--text-muted)]">
            ladestack.in / workspace
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenSearch}
          className="text-[11px] font-mono px-2.5 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
        >
          Search ⌘K
        </button>
      </div>

      {/* Main Workspace Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Sidebar */}
        <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-4">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
            Ecosystem Apps
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5">
            {[
              { name: "GB Coder", tag: "IDE" },
              { name: "LS PDF", tag: "17 Tools" },
              { name: "MD2PDF", tag: "Books" },
              { name: "Bharat Land", tag: "Math" },
              { name: "Swift Resume", tag: "A4" },
              { name: "LS Image", tag: "WebP" },
            ].map((app, i) => (
              <div
                key={app.name}
                className={`flex items-center justify-between px-2.5 py-2 rounded-lg text-xs ${
                  i === activePrompt
                    ? "bg-[var(--surface-elevated)] border border-[var(--border-subtle)] font-medium text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                <span className="truncate">{app.name}</span>
                <span className="text-[10px] font-mono text-[var(--text-muted)]">
                  {app.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Center Overview + Live Query */}
        <div className="lg:col-span-9 p-5 md:p-6 space-y-5 bg-[var(--surface-elevated)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                Interactive Runner
              </div>
              <h3 className="text-lg font-display font-medium text-[var(--text-primary)]">
                Ask LadeStack
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["IDE Sandbox", "Local PDF", "Land Math"].map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setActivePrompt(idx)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                    activePrompt === idx
                      ? "bg-[var(--text-primary)] text-[var(--bg-primary)]"
                      : "bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {current.metrics.map((m) => (
              <div
                key={m.label}
                className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
              >
                <div className="text-[11px] font-mono text-[var(--text-muted)]">
                  {m.label}
                </div>
                <div className="mt-1 text-lg md:text-2xl font-display font-semibold tabular-nums text-[var(--text-primary)]">
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePrompt}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={springSnappy}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-[var(--text-muted)]">
                <span>Prompt: &ldquo;{current.query}&rdquo;</span>
                <span>{current.source}</span>
              </div>
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {current.answer}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// 2. Step 01: Interactive GB Coder Preview
export function GbCoderMockup() {
  const [tab, setTab] = useState<"code" | "preview">("code");
  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] overflow-hidden shadow-sm">
      <div className="px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
          <Terminal className="w-3.5 h-3.5" />
          <span>gb-coder / App.tsx</span>
        </div>
        <div className="flex items-center gap-1 p-0.5 rounded-md bg-[var(--bg-tertiary)]">
          <button
            type="button"
            onClick={() => setTab("code")}
            className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors ${
              tab === "code"
                ? "bg-[var(--surface-elevated)] text-[var(--text-primary)] shadow-xs"
                : "text-[var(--text-muted)]"
            }`}
          >
            Code
          </button>
          <button
            type="button"
            onClick={() => setTab("preview")}
            className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors ${
              tab === "preview"
                ? "bg-[var(--surface-elevated)] text-[var(--text-primary)] shadow-xs"
                : "text-[var(--text-muted)]"
            }`}
          >
            Preview
          </button>
        </div>
      </div>

      {tab === "code" ? (
        <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto text-[var(--text-primary)] bg-[var(--surface-card)]">
{`import { WebContainer } from "@webcontainer/api";

export async function bootWorkspace(files) {
  const container = await WebContainer.boot();
  await container.mount(files);
  const dev = await container.spawn("npm", ["run", "dev"]);
  return dev.output;
}`}
        </pre>
      ) : (
        <div className="p-6 bg-[var(--surface-card)] flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-[var(--text-muted)]">
              WebContainers Runtime
            </div>
            <div className="mt-1 text-base font-display font-medium text-[var(--text-primary)]">
              localhost:5173 — Ready in 2.4s
            </div>
          </div>
          <a
            href="https://code.ladestack.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-mono"
          >
            <span>Open IDE</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </div>
  );
}

// 3. Step 02: Interactive LS PDF Local Runner
export function LsPdfMockup() {
  const [selectedTool, setSelectedTool] = useState("Compress");
  const stats: Record<string, string> = {
    Compress: "11.4 MB → 1.8 MB (84% reduced on-device)",
    Merge: "4 files combined (142 pages, 0.4s WASM worker)",
    Split: "Extracted pages 1–12 into standalone buffer",
    Watermark: "Applied vector diagonal watermark across 24 pages",
  };

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 space-y-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
          <FileText className="w-3.5 h-3.5" />
          <span>LS PDF · WASM Worker Pool</span>
        </div>
        <span className="text-[11px] font-mono text-[var(--text-muted)]">
          0 Bytes Uploaded
        </span>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {Object.keys(stats).map((tool) => (
          <button
            key={tool}
            type="button"
            onClick={() => setSelectedTool(tool)}
            className={`px-2 py-2 rounded-lg text-xs font-medium transition-colors ${
              selectedTool === tool
                ? "bg-[var(--text-primary)] text-[var(--bg-primary)]"
                : "bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
            }`}
          >
            {tool}
          </button>
        ))}
      </div>
      <div className="p-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-between gap-2">
        <span className="text-xs font-mono text-[var(--text-primary)]">
          {stats[selectedTool]}
        </span>
        <ShieldCheck className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
      </div>
    </div>
  );
}

// 4. Step 03: Interactive MD2PDF Preview
export function Md2PdfMockup() {
  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] overflow-hidden shadow-sm">
      <div className="px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-between text-xs font-mono text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5" />
          <span>MD2PDF · KaTeX Book Compiler</span>
        </span>
        <span>A4 Paged CSS</span>
      </div>
      <div className="grid grid-cols-2 divide-x divide-[var(--border-subtle)]">
        <div className="p-3.5 text-[11px] font-mono text-[var(--text-secondary)] bg-[var(--bg-secondary)]">
          <div># Systems Notes</div>
          <div className="mt-1 text-[var(--text-muted)]">$$E = mc^2$$</div>
          <div className="mt-1">- Chapter 01</div>
          <div>- Chapter 02</div>
        </div>
        <div className="p-3.5 bg-[var(--surface-card)]">
          <div className="text-xs font-display font-semibold text-[var(--text-primary)]">
            Systems Notes
          </div>
          <div className="mt-1.5 px-2 py-1 rounded bg-[var(--bg-tertiary)] text-[11px] font-mono text-center text-[var(--text-primary)]">
            E = mc²
          </div>
          <div className="mt-2 text-[10px] font-mono text-[var(--text-muted)]">
            Page 1 of 24 · Export Ready
          </div>
        </div>
      </div>
    </div>
  );
}

// 5. Step 04: Interactive Bharat Land Converter Widget
export function LandConverterMockup() {
  const [amount, setAmount] = useState("5");
  const [state, setState] = useState<IndianState>("Maharashtra");
  const [fromUnit, setFromUnit] = useState<LandUnit>("guntha");
  const [toUnit, setToUnit] = useState<LandUnit>("sqft");

  const numericVal = Number.parseFloat(amount);
  const result = convertLandArea(
    Number.isFinite(numericVal) ? numericVal : 0,
    fromUnit,
    toUnit,
    state
  );

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 space-y-3.5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)]">
          <Calculator className="w-3.5 h-3.5" />
          <span>Bharat Land Converter</span>
        </span>
        <select
          aria-label="Select Indian state"
          value={state}
          onChange={(e) => setState(e.target.value as IndianState)}
          className="text-xs font-mono px-2 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]"
        >
          <option value="Maharashtra">Maharashtra</option>
          <option value="Uttar Pradesh">Uttar Pradesh</option>
          <option value="Bihar">Bihar</option>
          <option value="Rajasthan">Rajasthan</option>
        </select>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <input
          type="number"
          min="0"
          step="any"
          aria-label="Land area value"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="px-2.5 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-sm font-mono tabular-nums text-[var(--text-primary)]"
        />
        <select
          aria-label="From land unit"
          value={fromUnit}
          onChange={(e) => setFromUnit(e.target.value as LandUnit)}
          className="px-2 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-mono text-[var(--text-primary)]"
        >
          <option value="guntha">Guntha</option>
          <option value="bigha">Bigha</option>
          <option value="biswa">Biswa</option>
          <option value="kattha">Kattha</option>
          <option value="acre">Acre</option>
          <option value="sqft">Sq. Ft.</option>
        </select>
        <select
          aria-label="To land unit"
          value={toUnit}
          onChange={(e) => setToUnit(e.target.value as LandUnit)}
          className="px-2 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-mono text-[var(--text-primary)]"
        >
          <option value="sqft">Sq. Ft.</option>
          <option value="sqm">Sq. M.</option>
          <option value="acre">Acre</option>
          <option value="hectare">Hectare</option>
          <option value="guntha">Guntha</option>
          <option value="bigha">Bigha</option>
        </select>
      </div>

      <div className="p-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-baseline justify-between">
        <span className="text-xs text-[var(--text-muted)]">Converted Result</span>
        <span className="text-lg font-display font-semibold tabular-nums text-[var(--text-primary)]">
          {result.toLocaleString()} {toUnit}
        </span>
      </div>
    </div>
  );
}

// 6. Scale Area Chart (Diagonal Hatched Fill like Accrue)
export function ScaleAreaChart() {
  const [hoverIdx, setHoverIdx] = useState<number | null>(4);
  const points = [
    { label: "Q1 25", value: "18K" },
    { label: "Q2 25", value: "34K" },
    { label: "Q3 25", value: "52K" },
    { label: "Q4 25", value: "76K" },
    { label: "Q1 26", value: "98K" },
    { label: "Q3 26", value: "124K+" },
  ];

  const coords = [
    [40, 190],
    [220, 168],
    [400, 145],
    [580, 112],
    [760, 74],
    [940, 26],
  ];

  return (
    <div className="relative w-full pt-4">
      <svg
        viewBox="0 0 980 220"
        className="w-full h-44 md:h-56 overflow-visible"
        role="img"
        aria-label="LadeStack ecosystem monthly executions growth chart"
      >
        <defs>
          <pattern
            id="hatchPattern"
            width="6"
            height="6"
            patternTransform="rotate(45 0 0)"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="6"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.16"
            />
          </pattern>
        </defs>

        {/* Horizontal Grid Lines */}
        {[40, 95, 150, 200].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="980"
            y2={y}
            stroke="currentColor"
            strokeOpacity="0.08"
          />
        ))}

        {/* Hatched Area */}
        <path
          d={`M 0 205 L ${coords.map(([x, y]) => `${x} ${y}`).join(" L ")} L 980 18 L 980 210 L 0 210 Z`}
          fill="url(#hatchPattern)"
          className="text-[var(--text-primary)]"
        />

        {/* Crisp Curve Line */}
        <path
          d={`M 0 205 L ${coords.map(([x, y]) => `${x} ${y}`).join(" L ")} L 980 18`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-[var(--text-primary)]"
        />

        {/* Interactive Nodes */}
        {coords.map(([x, y], idx) => (
          <g
            key={points[idx].label}
            className="cursor-pointer"
            onMouseEnter={() => setHoverIdx(idx)}
          >
            <circle
              cx={x}
              cy={y}
              r={hoverIdx === idx ? 6 : 4}
              fill="var(--bg-primary)"
              stroke="var(--text-primary)"
              strokeWidth="2"
            />
          </g>
        ))}
      </svg>

      {hoverIdx !== null && (
        <div className="mt-3 flex items-center justify-between text-xs font-mono text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-3">
          <span>Period: {points[hoverIdx].label}</span>
          <span className="font-semibold tabular-nums text-[var(--text-primary)]">
            {points[hoverIdx].value} client-side utility runs
          </span>
        </div>
      )}
    </div>
  );
}

// 7. Dark MCP & CLI Terminal Block
export function McpTerminalMockup() {
  const [copied, setCopied] = useState(false);
  const [ran, setRan] = useState(false);
  const cmd = "npx @ladestack/cli init gb-coder-template";

  const handleCopy = () => {
    navigator.clipboard?.writeText(cmd);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-xl border border-white/15 bg-[#12100F] overflow-hidden shadow-2xl">
      <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-400">
          <Cpu className="w-3.5 h-3.5" />
          <span>ladestack-mcp · local-first</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRan(!ran)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white text-black text-[11px] font-mono font-medium hover:bg-neutral-200 transition-colors"
          >
            <Play className="w-3 h-3" />
            <span>{ran ? "Reset" : "Simulate"}</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy CLI command"
            className="p-1.5 rounded border border-white/15 text-neutral-300 hover:text-white transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <div className="p-5 font-mono text-xs space-y-3 text-neutral-200">
        <div className="flex items-center gap-2">
          <span className="text-neutral-500">$</span>
          <span>{cmd}</span>
        </div>
        {ran ? (
          <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-neutral-300 space-y-1">
            <div>✓ Mounted WebContainers React + TypeScript template</div>
            <div>✓ Verified zero external telemetry hooks</div>
            <div className="text-white">Ready → https://code.ladestack.in/</div>
          </div>
        ) : (
          <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-neutral-400 leading-relaxed">
            Scaffolds local-first TypeScript workspace with Monaco bindings, WASM worker bridge, and strict dual-theme tokens.
          </div>
        )}
      </div>
    </div>
  );
}
