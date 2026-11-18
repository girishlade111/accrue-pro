export const ASSETS = {
  heroLight: "/src/assets/images/hero_metallic_light_1794990670057.jpg",
  heroDark: "/src/assets/images/hero_metallic_dark_1794990671111.jpg",
  founderPortrait: "/src/assets/images/founder_girish_portrait_1794990671254.jpg",
  puneWorkspace: "/src/assets/images/workspace_pune_studio_1794990671766.jpg",
  architectBg: "/src/assets/images/case_study_architect_bg_1794990672484.jpg",
} as const;

export const FOUNDER_PROFILE = {
  fullName: "Girish Balaso Lade",
  displayName: "Girish Lade",
  headline: "UI/UX Designer · Full-Stack Developer · Founder of LadeStack",
  positioning: "Engineer by training. Product builder by choice.",
  location: "Pune, Maharashtra, India",
  brandName: "LadeStack",
  officialDomain: "https://ladestack.in/",
  email: "admin@ladestack.in",
  socials: {
    github: "https://github.com/girishlade111",
    linkedin: "https://www.linkedin.com/in/girish-lade/",
    instagram: "https://www.instagram.com/girish_lade_/",
    codepen: "https://codepen.io/Girish-Lade-the-looper",
  },
  education: [
    "Diploma in Mechanical Engineering — Fabtech Technical Campus (2021)",
    "Engineering Studies — SVERI's College of Engineering, Pandharpur",
  ],
  philosophy:
    "Build software that is useful before it is complicated. Emphasize privacy-first local computing, zero-friction client workflows, and design systems that enhance user focus.",
};

export interface ProductItem {
  id: string;
  name: string;
  url: string;
  tagline: string;
  summary: string;
  stack: string[];
  metric: string;
  metricLabel: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "ladestack",
    name: "LadeStack",
    url: "https://ladestack.in/",
    tagline: "Ecosystem Portal & 9-Language Directory",
    summary:
      "Core platform, documentation hub, and product directory built with Astro and a 9-language internationalization strategy for global accessibility.",
    stack: ["Astro", "TypeScript", "Tailwind CSS", "i18n"],
    metric: "9",
    metricLabel: "Supported languages",
  },
  {
    id: "gb-coder",
    name: "GB Coder",
    url: "https://code.ladestack.in/",
    tagline: "Browser-Native IDE with WebContainers",
    summary:
      "Browser-based code studio featuring Monaco Editor, WebContainers virtual Node.js runtime, live sandbox previews, and IndexedDB local persistence.",
    stack: ["React", "Monaco Editor", "WebContainers", "IndexedDB"],
    metric: "100%",
    metricLabel: "In-browser Node.js runtime",
  },
  {
    id: "ls-pdf",
    name: "LS PDF",
    url: "https://pdf.ladestack.in/",
    tagline: "17-in-1 Privacy-First PDF Suite",
    summary:
      "17-in-1 client-side PDF utility running via WebAssembly and Web Workers. Merge, split, compress, and watermark with zero file uploads to external servers.",
    stack: ["PDF.js", "WebAssembly", "Web Workers", "TypeScript"],
    metric: "0 KB",
    metricLabel: "Uploaded to remote servers",
  },
  {
    id: "md2pdf",
    name: "MD2PDF",
    url: "https://md2pdf.ladestack.in/",
    tagline: "GitHub Markdown to Print-Ready Book",
    summary:
      "Markdown-to-PDF book publisher with GitHub repository importing, KaTeX mathematical formula rendering, syntax-highlighted blocks, and print-CSS layout.",
    stack: ["Next.js", "KaTeX", "GitHub API", "Print CSS"],
    metric: "3.2s",
    metricLabel: "Repo-to-book compile",
  },
  {
    id: "bharat-land",
    name: "Bharat Land Converter",
    url: "https://land.ladestack.in/",
    tagline: "State-Specific Indian Land Math Engine",
    summary:
      "Regional Indian land area unit converter supporting Guntha, Bigha, Biswa, Kattha, Acres, and Hectares with transparent state-specific conversion formulas.",
    stack: ["TypeScript", "React", "Decimal Precision", "PWA"],
    metric: "28",
    metricLabel: "Regional state presets",
  },
  {
    id: "swift-resume",
    name: "Swift Resume",
    url: "https://resume.ladestack.in/",
    tagline: "ATS-Compliant Live A4 Builder",
    summary:
      "Free ATS-friendly resume builder featuring instant A4 print preview, keyboard-first section reordering, and local storage draft persistence.",
    stack: ["React", "Tailwind CSS", "LocalStorage", "Print Engine"],
    metric: "100",
    metricLabel: "Lighthouse performance",
  },
  {
    id: "ls-image",
    name: "LS Image Compressor",
    url: "https://img.ladestack.in/",
    tagline: "OffscreenCanvas Media Optimizer",
    summary:
      "Client-side image optimization and format conversion (WebP, AVIF, PNG, JPEG) running asynchronously inside OffscreenCanvas worker threads.",
    stack: ["OffscreenCanvas", "Web Workers", "TypeScript", "Vite"],
    metric: "78%",
    metricLabel: "Average size reduction",
  },
];

export const TECH_STACK_MARQUEE = [
  "TypeScript",
  "Next.js",
  "Astro",
  "React 19",
  "Tailwind CSS",
  "WebContainers",
  "Monaco Editor",
  "PDF.js",
  "WebAssembly",
  "Framer Motion",
  "Supabase",
  "Vite",
];

export interface SolutionTrack {
  id: string;
  label: string;
  productName: string;
  productUrl: string;
  headline: string;
  description: string;
  promptExample: string;
  highlights: string[];
  architectureNote: string;
}

export const SOLUTION_TRACKS: SolutionTrack[] = [
  {
    id: "developer-studio",
    label: "Developer Studio",
    productName: "GB Coder",
    productUrl: "https://code.ladestack.in/",
    headline: "Zero-setup browser sandboxing for rapid prototyping.",
    description:
      "Boot an isolated Node.js runtime straight in the browser tab using WebContainers, edit files in Monaco with full TypeScript IntelliSense, and persist workspaces to IndexedDB.",
    promptExample: "Create a Vite + React component and export workspace as ZIP",
    highlights: [
      "Full Monaco Editor with multi-file tabs & TypeScript diagnostics",
      "Real-time WebContainers dev server inside isolated iframe sandbox",
      "Offline-capable workspace persistence via IndexedDB",
    ],
    architectureNote: "COOP/COEP headers enable SharedArrayBuffer for in-browser Node execution.",
  },
  {
    id: "privacy-utilities",
    label: "Privacy PDF",
    productName: "LS PDF",
    productUrl: "https://pdf.ladestack.in/",
    headline: "17 on-device document tools with zero server uploads.",
    description:
      "Confidential contracts, tax filings, and academic manuscripts stay strictly inside browser memory. WebAssembly and dedicated Web Workers handle compression, merging, and page reordering smoothly.",
    promptExample: "Compress 42-page financial PDF under 2 MB locally",
    highlights: [
      "Zero network transfer: documents never touch external storage buckets",
      "Non-blocking Web Worker pipeline keeps UI responsive at 60fps",
      "Batch merge, split, rotate, extract, and watermark workflows",
    ],
    architectureNote: "Worker pool streams ArrayBuffers directly into compiled WASM modules.",
  },
  {
    id: "doc-publishing",
    label: "MD Publishing",
    productName: "MD2PDF",
    productUrl: "https://md2pdf.ladestack.in/",
    headline: "Turn scattered GitHub Markdown into structured books.",
    description:
      "Import documentation folders straight from GitHub repositories, render technical math via KaTeX, auto-generate clean chapter tables of contents, and export print-ready A4 PDFs.",
    promptExample: "Import girishlade111/docs-handbook and compile with KaTeX",
    highlights: [
      "Direct GitHub repository tree fetching with branch selection",
      "First-class KaTeX equations and fenced code syntax themes",
      "Paged Media CSS rules for crisp headers, footers, and page breaks",
    ],
    architectureNote: "Unified AST parser normalizes headings into nested TOC bookmarks.",
  },
  {
    id: "regional-math",
    label: "Land Math",
    productName: "Bharat Land Converter",
    productUrl: "https://land.ladestack.in/",
    headline: "State-aware regional unit math without ambiguity.",
    description:
      "Indian land measurements vary across states—1 Bigha in Maharashtra differs from Uttar Pradesh or Bihar. Bharat Land Converter exposes transparent state-specific formulas in plain language.",
    promptExample: "Convert 2.5 Guntha to Square Feet (Maharashtra standard)",
    highlights: [
      "Supports Guntha, Bigha, Biswa, Kattha, Acre, Hectare, SqFt, SqM",
      "Explicit state selector displaying exact multiplier behind every figure",
      "Instant bidirectional calculation with shareable breakdown link",
    ],
    architectureNote: "Pure deterministic conversion matrix verified against revenue standards.",
  },
  {
    id: "ai-engineering",
    label: "AI Workflows",
    productName: "LadeStack AI Pipeline",
    productUrl: "https://ladestack.in/",
    headline: "BYOK multi-model engineering workflows you control.",
    description:
      "Pair clean design systems with bring-your-own-key coding agents, MCP connectors, and human-reviewed diff pipelines to ship production software faster without vendor lock-in.",
    promptExample: "Generate accessible React component & unit tests from spec",
    highlights: [
      "Zero lock-in BYOK architecture across Gemini, Claude, and OpenAI",
      "Human-in-the-loop review gates before any file mutation",
      "Structured TypeScript schemas and automated test verification",
    ],
    architectureNote: "Typed tool contracts isolate model reasoning from deterministic execution.",
  },
];

export interface CaseStudyItem {
  slug: string;
  product: string;
  companyTag: string;
  title: string;
  subtitle: string;
  metricValue: string;
  metricLabel: string;
  role: string;
  timeline: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  problem: string;
  architectureDecisions: {
    title: string;
    rationale: string;
  }[];
  codeSnippet: string;
  benchmarks: {
    label: string;
    value: string;
    detail: string;
  }[];
  roadmap: string[];
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "gb-coder",
    product: "GB Coder",
    companyTag: "Browser IDE",
    title: "Building a Full-Fledged Browser IDE with WebContainers & Monaco",
    subtitle: "Eliminating local environment friction so developers can boot Node.js projects in under 3 seconds.",
    metricValue: "2.4s",
    metricLabel: "Cold boot in browser",
    role: "Creator & Systems Architect",
    timeline: "Q3 2025 – Present",
    stack: ["React", "TypeScript", "Monaco Editor", "WebContainers", "IndexedDB", "Tailwind CSS"],
    liveUrl: "https://code.ladestack.in/",
    githubUrl: "https://github.com/girishlade111",
    problem:
      "Students and frontend engineers frequently lose hours debugging mismatched Node versions, broken global CLI installs, and heavy container setups before writing a single line of application code. Cloud IDEs solve this via remote VMs, but introduce server latency, session timeouts, and subscription paywalls.",
    architectureDecisions: [
      {
        title: "WebContainers over Remote Cloud Sandboxes",
        rationale:
          "Running Node.js directly inside browser WebAssembly eliminates cold VM provisioning costs and delivers sub-millisecond filesystem writes with offline resilience.",
      },
      {
        title: "IndexedDB Snapshot Persistence",
        rationale:
          "Every keystroke debounces a lightweight virtual filesystem diff into IndexedDB, guaranteeing zero data loss across accidental tab refreshes.",
      },
      {
        title: "Strict Cross-Origin Isolation Headers",
        rationale:
          "Configured COOP/COEP response headers at the edge so SharedArrayBuffer operates reliably while keeping external preview assets safely sandboxed.",
      },
    ],
    codeSnippet: `// Boot virtual filesystem and attach live dev server preview
const instance = await WebContainer.boot();
await instance.mount(workspaceFiles);

const install = await instance.spawn("npm", ["install"]);
await install.exit;

const server = await instance.spawn("npm", ["run", "dev"]);
instance.on("server-ready", (_port, url) => {
  setPreviewUrl(url);
});`,
    benchmarks: [
      { label: "Boot Latency", value: "2.4s", detail: "Cached dependency mount to live Vite preview" },
      { label: "Server Cost", value: "$0", detail: "100% compute executes on user hardware" },
      { label: "Lighthouse", value: "99", detail: "Lazy-loaded Monaco & worker chunks" },
    ],
    roadmap: [
      "Multi-cursor collaborative workspace sync via WebRTC",
      "Built-in GitHub Gist and repository push integration",
      "Integrated terminal command history and custom themes",
    ],
  },
  {
    slug: "ls-pdf",
    product: "LS PDF",
    companyTag: "Local Utility",
    title: "17-in-1 Privacy-First PDF Suite Powered by WebAssembly & Workers",
    subtitle: "Processing sensitive financial and academic PDFs locally with zero server uploads.",
    metricValue: "0 KB",
    metricLabel: "Sent to external servers",
    role: "Lead Engineer & UI Designer",
    timeline: "Q4 2025 – Present",
    stack: ["TypeScript", "PDF.js", "pdf-lib", "WebAssembly", "Web Workers"],
    liveUrl: "https://pdf.ladestack.in/",
    githubUrl: "https://github.com/girishlade111",
    problem:
      "Popular online PDF tools force users to upload private contracts, bank statements, and identity scans to unknown cloud servers, often gating basic merges or compressions behind aggressive download limits and intrusive ads.",
    architectureDecisions: [
      {
        title: "Dedicated Web Worker Pool",
        rationale:
          "PDF rasterization and byte stream manipulation block the main thread if executed synchronously. Isolating tasks inside Web Workers keeps drag-and-drop page sorting smooth at 60fps.",
      },
      {
        title: "Transferable ArrayBuffer Memory Management",
        rationale:
          "Large multi-hundred-page documents pass buffers by ownership transfer rather than deep cloning, preventing browser out-of-memory crashes.",
      },
    ],
    codeSnippet: `// Transfer PDF bytes to background worker without copying
const buffer = await file.arrayBuffer();
pdfWorker.postMessage(
  { action: "COMPRESS_PDF", payload: buffer, quality: 0.72 },
  [buffer]
);`,
    benchmarks: [
      { label: "Data Egress", value: "0 Bytes", detail: "Verified zero upload network requests" },
      { label: "Tools Included", value: "17", detail: "Merge, split, compress, rotate, sign, watermark" },
      { label: "UI Frame Rate", value: "60 fps", detail: "Offloaded main-thread execution" },
    ],
    roadmap: [
      "Client-side OCR text layer extraction via Tesseract WASM",
      "Batch ZIP archive packaging for multi-file splits",
    ],
  },
  {
    slug: "md2pdf",
    product: "MD2PDF",
    companyTag: "Publishing",
    title: "MD2PDF: Compiling GitHub Markdown Repositories into Print-Ready Books",
    subtitle: "Turning living documentation and engineering handbooks into structured PDFs with KaTeX math.",
    metricValue: "3.2s",
    metricLabel: "Full repo compile time",
    role: "Product Architect",
    timeline: "Q1 2026",
    stack: ["Next.js", "TypeScript", "KaTeX", "Unified / Remark", "Paged CSS"],
    liveUrl: "https://md2pdf.ladestack.in/",
    githubUrl: "https://github.com/girishlade111",
    problem:
      "Technical writers maintain rich Markdown documentation in GitHub, yet generating a clean offline PDF book with mathematical equations, consistent typography, and auto-numbered chapters usually requires installing fragile LaTeX toolchains.",
    architectureDecisions: [
      {
        title: "GitHub Tree API Recursive Fetcher",
        rationale:
          "Fetches repository Markdown files and relative image paths in parallel, rewriting asset links automatically before rendering.",
      },
      {
        title: "CSS Paged Media Engine",
        rationale:
          "Leverages @page margin boxes and break-inside rules so code blocks and tables never split awkwardly across printed pages.",
      },
    ],
    codeSnippet: `// Extract heading hierarchy for automated PDF table of contents
const toc = headings.map((h) => ({
  depth: h.depth,
  title: h.text,
  anchor: slugify(h.text),
}));`,
    benchmarks: [
      { label: "Compile Speed", value: "3.2s", detail: "50-page Markdown handbook with equations" },
      { label: "Math Engine", value: "KaTeX", detail: "Sub-millisecond LaTeX formula typesetting" },
      { label: "Zero Dependencies", value: "Browser", detail: "No local Pandoc or TeX install needed" },
    ],
    roadmap: [
      "Custom cover designer with live typographic presets",
      "EPUB export pipeline sharing the same AST",
    ],
  },
  {
    slug: "bharat-land-converter",
    product: "Bharat Land Converter",
    companyTag: "GovTech Utility",
    title: "Standardizing Regional Indian Land Measurements with Transparent Formulas",
    subtitle: "Eliminating conversion errors across Guntha, Bigha, Biswa, and Kattha with state-aware math.",
    metricValue: "28",
    metricLabel: "State presets & formulas",
    role: "Designer & Full-Stack Builder",
    timeline: "2025",
    stack: ["React", "TypeScript", "Tailwind CSS", "PWA"],
    liveUrl: "https://land.ladestack.in/",
    githubUrl: "https://github.com/girishlade111",
    problem:
      "Real estate buyers, farmers, and civil engineers across India deal with legacy units like Guntha and Bigha whose exact square-foot values change by state. Generic unit converters silently apply one hardcoded value, leading to costly miscalculations.",
    architectureDecisions: [
      {
        title: "Explicit State Formula Matrix",
        rationale:
          "Every conversion displays the selected state and exact square-foot baseline next to the result so users can verify calculations on paper.",
      },
      {
        title: "Offline PWA Support",
        rationale:
          "Field surveyors in low-connectivity rural regions can calculate conversions reliably once cached.",
      },
    ],
    codeSnippet: `export function convertLandArea(value: number, from: LandUnit, to: LandUnit, state: IndianState) {
  const sqFt = value * getUnitSqFt(from, state);
  return Number((sqFt / getUnitSqFt(to, state)).toFixed(4));
}`,
    benchmarks: [
      { label: "Precision", value: "4 decimals", detail: "Auditable exact square-foot conversion" },
      { label: "Offline Ready", value: "100%", detail: "Zero runtime API calls required" },
      { label: "Page Weight", value: "42 KB", detail: "Loads instantaneously on 3G networks" },
    ],
    roadmap: [
      "Marathi, Hindi, and Gujarati localized interfaces",
      "Plot dimension perimeter & irregular polygon estimator",
    ],
  },
  {
    slug: "swift-resume",
    product: "Swift Resume",
    companyTag: "Career Tool",
    title: "Swift Resume: Instant ATS-Friendly A4 Builder with Zero Sign-Up Walls",
    subtitle: "Helping students and engineers craft clean, parser-friendly resumes stored locally.",
    metricValue: "100",
    metricLabel: "Lighthouse Performance",
    role: "Creator",
    timeline: "2025",
    stack: ["React", "TypeScript", "LocalStorage", "Print CSS"],
    liveUrl: "https://resume.ladestack.in/",
    githubUrl: "https://github.com/girishlade111",
    problem:
      "Job seekers spend hours aligning columns in generic design tools only to find their exported PDF breaks Applicant Tracking Systems, or get hit by a subscription paywall right when clicking Download.",
    architectureDecisions: [
      {
        title: "Single-Column Semantic HTML to Vector PDF",
        rationale:
          "Using native semantic markup with browser vector print guarantees crisp selectable text that ATS parsers read accurately.",
      },
    ],
    codeSnippet: `@media print {
  @page { size: A4; margin: 14mm; }
  .resume-sheet { box-shadow: none; width: 100%; }
}`,
    benchmarks: [
      { label: "ATS Readability", value: "100%", detail: "Pure vector text & semantic heading order" },
      { label: "Paywalls", value: "None", detail: "Completely free export with local drafts" },
    ],
    roadmap: ["JSON Resume import/export compatibility", "Multiple minimalist typographic templates"],
  },
  {
    slug: "ls-image-compressor",
    product: "LS Image Compressor",
    companyTag: "Media Tool",
    title: "OffscreenCanvas Image Compression & Format Conversion in Browser Threads",
    subtitle: "Batch converting PNGs and JPEGs to WebP/AVIF without uploading product assets.",
    metricValue: "78%",
    metricLabel: "Median payload savings",
    role: "Engineer",
    timeline: "2025",
    stack: ["OffscreenCanvas", "Web Workers", "TypeScript", "Vite"],
    liveUrl: "https://img.ladestack.in/",
    githubUrl: "https://github.com/girishlade111",
    problem:
      "Designers and developers regularly compress dozens of UI screenshots and hero images before deploying, yet web-based compressors throttle batch sizes and queue uploads on remote servers.",
    architectureDecisions: [
      {
        title: "OffscreenCanvas inside Dedicated Workers",
        rationale:
          "Encoding high-resolution images in parallel worker threads prevents UI stutter even when dropping 25+ images simultaneously.",
      },
    ],
    codeSnippet: `const bitmap = await createImageBitmap(file);
const canvas = new OffscreenCanvas(targetWidth, targetHeight);
const ctx = canvas.getContext("2d");
ctx?.drawImage(bitmap, 0, 0, targetWidth, targetHeight);
const blob = await canvas.convertToBlob({ type: "image/webp", quality: 0.82 });`,
    benchmarks: [
      { label: "Size Reduction", value: "78%", detail: "Average WebP compression ratio at 82% quality" },
      { label: "Privacy", value: "Local", detail: "Zero image bytes leave the user device" },
    ],
    roadmap: ["AVIF progressive encoding presets", "Visual split-slider quality comparison"],
  },
];

export interface IntegrationItem {
  slug: string;
  name: string;
  category: "Frontend" | "Runtime" | "Storage" | "Infrastructure";
  description: string;
  shortRole: string;
  usedIn: string[];
  codeExample: string;
  architectureSummary: string;
}

export const INTEGRATIONS: IntegrationItem[] = [
  {
    slug: "typescript",
    name: "TypeScript",
    category: "Frontend",
    shortRole: "Strict static typing across UI and domain engines",
    description: "Strict type safety across every LadeStack utility, conversion matrix, and API boundary.",
    usedIn: ["GB Coder", "LS PDF", "Bharat Land Converter", "LadeStack"],
    architectureSummary: "Strict compiler flags eliminate null-reference bugs in complex client-side math and AST parsers.",
    codeExample: `export interface ConversionResult {
  input: number;
  unit: LandUnit;
  output: number;
  stateFormula: string;
}`,
  },
  {
    slug: "nextjs",
    name: "Next.js 15",
    category: "Frontend",
    shortRole: "App Router, edge caching, and hybrid rendering",
    description: "App Router architecture powering rapid SSR document pipelines and developer workflows.",
    usedIn: ["MD2PDF", "Client MVPs"],
    architectureSummary: "Server Actions and streaming route handlers accelerate GitHub tree compilation without exposing tokens.",
    codeExample: `export async function fetchRepoTree(owner: string, repo: string) {
  const res = await fetch(\`https://api.github.com/repos/\${owner}/\${repo}/git/trees/main?recursive=1\`);
  return res.json();
}`,
  },
  {
    slug: "astro",
    name: "Astro",
    category: "Frontend",
    shortRole: "Zero-JS islands & 9-language content portal",
    description: "Zero-JavaScript-by-default static architecture delivering instant Core Web Vitals for LadeStack.in.",
    usedIn: ["LadeStack Portal"],
    architectureSummary: "Islands architecture ships zero unnecessary runtime JS while supporting 9 localized routes.",
    codeExample: `// astro.config.mjs i18n configuration
export default defineConfig({
  i18n: {
    defaultLocale: "en",
    locales: ["en", "hi", "mr", "es", "fr", "de", "ja", "pt", "ar"],
  },
});`,
  },
  {
    slug: "monaco-editor",
    name: "Monaco Editor",
    category: "Runtime",
    shortRole: "VS Code-grade editing in the browser",
    description: "Full IntelliSense, multi-cursor editing, and syntax themes embedded inside GB Coder.",
    usedIn: ["GB Coder"],
    architectureSummary: "Web worker language services provide real-time TypeScript diagnostics directly inside the tab.",
    codeExample: `monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
  target: monaco.languages.typescript.ScriptTarget.ES2022,
  jsx: monaco.languages.typescript.JsxEmit.ReactJSX,
});`,
  },
  {
    slug: "webcontainers",
    name: "WebContainers",
    category: "Runtime",
    shortRole: "Browser-native Node.js execution",
    description: "Runs full Node.js dev servers and npm package installs natively inside a browser tab.",
    usedIn: ["GB Coder"],
    architectureSummary: "Virtual filesystem mounts instantaneously using SharedArrayBuffer isolation.",
    codeExample: `const webcontainer = await WebContainer.boot();
await webcontainer.mount(files);
const devProcess = await webcontainer.spawn("npm", ["run", "dev"]);`,
  },
  {
    slug: "pdf-js",
    name: "PDF.js",
    category: "Runtime",
    shortRole: "Client-side PDF parsing and canvas rendering",
    description: "Renders high-DPI PDF page thumbnails and extracts document structure entirely on-device.",
    usedIn: ["LS PDF"],
    architectureSummary: "Decoupled worker thread decodes PDF streams while keeping UI thumbnails fluid.",
    codeExample: `const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
const pdf = await loadingTask.promise;
const page = await pdf.getPage(1);`,
  },
  {
    slug: "tailwind-css",
    name: "Tailwind CSS",
    category: "Frontend",
    shortRole: "Design token system and utility composition",
    description: "Tokenized light/dark theme variables paired with deterministic utility spacing.",
    usedIn: ["All LadeStack Products"],
    architectureSummary: "CSS variables drive instant dual-theme switching with zero runtime CSS-in-JS overhead.",
    codeExample: `@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *));`,
  },
  {
    slug: "framer-motion",
    name: "Framer Motion",
    category: "Frontend",
    shortRole: "Spring physics and layout transitions",
    description: "GPU-composited spring physics, shared layout morphing, and accessible AnimatePresence transitions.",
    usedIn: ["LadeStack Portfolio", "GB Coder"],
    architectureSummary: "Standardized spring presets enforce tactile 200ms responsiveness across menus and cards.",
    codeExample: `<motion.div
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ type: "spring", stiffness: 400, damping: 30 }}
/>`,
  },
  {
    slug: "indexeddb",
    name: "IndexedDB & LocalStorage",
    category: "Storage",
    shortRole: "Zero-latency offline user persistence",
    description: "Client-side structured storage keeping user projects, drafts, and settings completely private.",
    usedIn: ["GB Coder", "Swift Resume"],
    architectureSummary: "Debounced local transactions ensure zero work is lost on page reload without requiring sign-in.",
    codeExample: `const tx = db.transaction("workspaces", "readwrite");
await tx.objectStore("workspaces").put({ id: "main", files, updatedAt: Date.now() });`,
  },
  {
    slug: "webassembly",
    name: "WebAssembly",
    category: "Runtime",
    shortRole: "Near-native local media & document compute",
    description: "Compiles heavy PDF optimization and image processing routines to native-speed browser bytecode.",
    usedIn: ["LS PDF", "GB Coder"],
    architectureSummary: "Zero server round-trips combined with deterministic binary execution.",
    codeExample: `const wasmModule = await WebAssembly.instantiateStreaming(fetch("/workers/optimize.wasm"));`,
  },
  {
    slug: "supabase",
    name: "Supabase",
    category: "Storage",
    shortRole: "Postgres & row-level auth for client MVPs",
    description: "Production PostgreSQL persistence and authentication layer for multi-user SaaS engagements.",
    usedIn: ["Client MVPs", "Analytics"],
    architectureSummary: "Row-level security policies isolate tenant workspaces directly at the database layer.",
    codeExample: `const { data } = await supabase
  .from("projects")
  .select("id, title, updated_at")
  .order("updated_at", { ascending: false });`,
  },
  {
    slug: "github-api",
    name: "GitHub API",
    category: "Infrastructure",
    shortRole: "Repository ingestion & release automation",
    description: "Fetches Markdown trees, parses branch diffs, and automates release publishing.",
    usedIn: ["MD2PDF", "LadeStack"],
    architectureSummary: "GraphQL and REST tree endpoints pull entire documentation folders in a single request.",
    codeExample: `const response = await fetch("https://api.github.com/users/girishlade111/repos?sort=updated");`,
  },
];

export interface BlogArticle {
  slug: string;
  category: "Engineering" | "Architecture" | "Design Systems";
  title: string;
  summary: string;
  date: string;
  readTime: string;
  tags: string[];
  sections: {
    heading: string;
    body: string;
    code?: string;
  }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "mechanical-engineering-to-software-architecture",
    category: "Engineering",
    title: "What Mechanical Engineering Taught Me About Designing Resilient Software",
    summary: "Applying systems thinking, tolerance margins, and failure-mode analysis from Fabtech & SVERI to frontend architecture.",
    date: "Oct 12, 2026",
    readTime: "6 min read",
    tags: ["Systems", "Career", "Architecture"],
    sections: [
      {
        heading: "Tolerances, Constraints, and Interfaces",
        body: "In mechanical engineering, you never design a shaft without specifying its tolerance against the bearing housing. Software systems fail for the exact same reason: ambiguous boundaries between components. Defining strict TypeScript contracts is the digital equivalent of geometric dimensioning and tolerancing.",
      },
      {
        heading: "Utility Before Ornamentation",
        body: "Every component in a physical assembly earns its mass by bearing load or transmitting motion. Across LadeStack tools—from LS PDF to Bharat Land Converter—every UI panel must earn its pixels by reducing user effort.",
        code: `// Deterministic boundary validation before execution
export function assertPositiveArea(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return value;
}`,
      },
    ],
  },
  {
    slug: "local-first-pdf-processing-webassembly",
    category: "Architecture",
    title: "Zero-Upload Document Pipelines: Building LS PDF with Web Workers",
    summary: "How moving 17 PDF tools into browser worker threads eliminated server bills and guaranteed user privacy.",
    date: "Sep 28, 2026",
    readTime: "7 min read",
    tags: ["WebAssembly", "Privacy", "Web Workers"],
    sections: [
      {
        heading: "Why Cloud PDF Converters Broken Trust",
        body: "Uploading confidential financial statements or legal agreements to random cloud buckets just to reorder two pages never made architectural sense. Modern browsers already possess multi-core worker threads and fast binary array buffers.",
      },
      {
        heading: "Zero-Copy Buffer Transfers",
        body: "Passing a 40 MB PDF between the main thread and a Web Worker normally doubles memory usage. By using Transferable objects, ownership shifts instantaneously without cloning bytes.",
        code: `worker.postMessage({ type: "MERGE", buffers }, buffers);`,
      },
    ],
  },
  {
    slug: "webcontainers-browser-ide-lessons",
    category: "Engineering",
    title: "Inside GB Coder: Booting Node.js Inside a Browser Tab",
    summary: "Architectural notes on COOP/COEP headers, Monaco worker bundling, and IndexedDB filesystem diffs.",
    date: "Sep 04, 2026",
    readTime: "8 min read",
    tags: ["WebContainers", "Monaco", "IDE"],
    sections: [
      {
        heading: "The Friction of Local Setup",
        body: "When teaching React or testing a quick Tailwind layout, waiting for npm installs across inconsistent local environments kills creative momentum. WebContainers puts a virtual Linux-like Node runtime directly inside Chromium.",
      },
      {
        heading: "Persisting State Without Accounts",
        body: "GB Coder deliberately avoids mandatory sign-in walls. Workspaces snapshot automatically into IndexedDB so returning to the tab restores your entire directory tree instantaneously.",
      },
    ],
  },
  {
    slug: "designing-calm-developer-interfaces",
    category: "Design Systems",
    title: "Architectural Hairlines & Restraint: Crafting Calm Developer Tools",
    summary: "Why crisp 1px grid rules, tabular numerals, and dual-theme parity outperform neon-heavy templates.",
    date: "Aug 19, 2026",
    readTime: "5 min read",
    tags: ["UI/UX", "Typography", "Tokens"],
    sections: [
      {
        heading: "Separating Structure with Hairlines",
        body: "When an interface presents dense technical information, heavy drop shadows and nested rounded cards create visual noise. A disciplined 1px architectural grid creates clarity without competing with the content.",
      },
      {
        heading: "Dual-Theme Contrast Discipline",
        body: "Dark mode is not merely inverted colors. Surfaces require subtle luminance elevation steps while text requires optical weight compensation so copy remains effortless to scan.",
      },
    ],
  },
  {
    slug: "multilingual-astro-architecture-9-languages",
    category: "Architecture",
    title: "Scaling LadeStack.in to 9 Languages with Astro Islands",
    summary: "Shipping localized technical documentation across global markets with near-zero client JavaScript.",
    date: "Jul 30, 2026",
    readTime: "5 min read",
    tags: ["Astro", "i18n", "Performance"],
    sections: [
      {
        heading: "Performance as Accessibility",
        body: "Many developers and students access LadeStack utilities on entry-level laptops or metered mobile connections. Astro compiles localized pages to lean static HTML, hydrating interactive widgets only where needed.",
      },
    ],
  },
  {
    slug: "state-specific-land-math-india",
    category: "Engineering",
    title: "Encoding Regional Indian Land Units Without Ambiguity",
    summary: "Designing a deterministic conversion engine for Guntha, Bigha, Biswa, and Kattha across Indian states.",
    date: "Jul 08, 2026",
    readTime: "4 min read",
    tags: ["TypeScript", "PWA", "GovTech"],
    sections: [
      {
        heading: "Why Generic Converters Fail Local Users",
        body: "A Pucca Bigha in Uttar Pradesh equals 27,000 sq ft, whereas Maharashtra measurements follow different regional ratios. Making the selected state formula visible builds immediate trust.",
      },
    ],
  },
];

export interface ChangelogRelease {
  version: string;
  date: string;
  monthLabel: string;
  title: string;
  summary: string;
  bullets: string[];
  visualType: "gb-coder" | "ls-pdf" | "md2pdf" | "land";
}

export const CHANGELOG_RELEASES: ChangelogRelease[] = [
  {
    version: "V2.4.0",
    date: "Sep 24, 2026",
    monthLabel: "September Update",
    title: "GB Coder WebContainers Upgrade & ZIP Export",
    summary: "Full virtual terminal emulation, faster dependency caching, and one-click project ZIP downloads.",
    bullets: [
      "Upgraded WebContainers runtime for 35% faster npm install resolution",
      "Added integrated ANSI terminal pane alongside live iframe preview",
      "One-click export workspace to clean ZIP archive from IndexedDB",
      "Side-by-side responsive viewport switcher (Desktop / Tablet / Mobile)",
    ],
    visualType: "gb-coder",
  },
  {
    version: "V2.2.0",
    date: "Aug 18, 2026",
    monthLabel: "August Update",
    title: "LS PDF 17-Tool Suite Migration to Web Workers",
    summary: "Every PDF operation now executes on dedicated worker threads with zero main-thread stutter.",
    bullets: [
      "Migrated all 17 tools (merge, split, compress, watermark, rotate) to worker pool",
      "Added visual drag-and-drop page reordering with high-DPI thumbnails",
      "Zero server transfers verified via strict Content-Security-Policy connect-src",
      "Batch compression progress meter with instant byte-savings breakdown",
    ],
    visualType: "ls-pdf",
  },
  {
    version: "V2.0.0",
    date: "Jul 14, 2026",
    monthLabel: "July Update",
    title: "MD2PDF GitHub Repo Book Builder & KaTeX Engine",
    summary: "Import multi-file GitHub documentation folders and compile print-ready PDFs with equations.",
    bullets: [
      "Direct GitHub repository URL importer with automatic relative asset resolution",
      "Integrated KaTeX engine for crisp inline and block mathematical notation",
      "Automated chapter table of contents and clean page-break rules",
      "Live dual-pane Markdown editor and A4 paged preview",
    ],
    visualType: "md2pdf",
  },
  {
    version: "V1.8.0",
    date: "Jun 02, 2026",
    monthLabel: "June Update",
    title: "Bharat Land Converter 28-State Preset Expansion",
    summary: "Expanded regional Indian land formulas with transparent side-by-side calculation proof.",
    bullets: [
      "Added state-specific presets for Maharashtra, UP, Bihar, Rajasthan, and more",
      "Displays exact sq. ft. formula baseline under every converted number",
      "Offline PWA caching for field usage in low-connectivity areas",
    ],
    visualType: "land",
  },
];

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  subtitle: string;
  baseMonthly: number;
  unitLabel: string;
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "open-source",
    name: "Community / Open Source",
    subtitle: "Free public tools for students, devs & creators",
    baseMonthly: 0,
    unitLabel: "forever, zero paywalls",
    ctaLabel: "EXPLORE TOOLS",
    ctaHref: "/product",
    features: [
      "Full access to all 7 LadeStack utilities",
      "100% client-side local PDF & image processing",
      "Browser-native GB Coder workspace",
      "Public GitHub repositories & MIT templates",
      "Zero ads, zero tracking cookies",
    ],
  },
  {
    id: "professional-mvp",
    name: "Professional MVP",
    badge: "POPULAR",
    subtitle: "Bespoke web product & design system build",
    baseMonthly: 29,
    unitLabel: "/hr or milestone sprint",
    ctaLabel: "START A PROJECT",
    ctaHref: "/contact",
    highlighted: true,
    features: [
      "End-to-end Next.js / React + TypeScript build",
      "Custom Framer Motion interaction language",
      "Dual-theme WCAG AA accessible design tokens",
      "Responsive 1440px desktop to mobile polish",
      "30 days post-launch engineering support",
    ],
  },
  {
    id: "architecture-retainer",
    name: "Architecture Retainer",
    subtitle: "For scaling teams & AI-augmented pipelines",
    baseMonthly: 49,
    unitLabel: "/hr advisory & architecture",
    ctaLabel: "BOOK CONSULTATION",
    ctaHref: "/contact",
    features: [
      "Frontend & WebAssembly systems architecture",
      "Core Web Vitals & Lighthouse 100 optimization",
      "BYOK multi-model AI workflow integration",
      "Automated test suites & CI/CD reliability",
      "Dedicated weekly design & engineering reviews",
    ],
  },
];

export const COMPARISON_GROUPS = [
  {
    group: "Core Deliverables",
    rows: [
      { label: "LadeStack Public Tools", free: true, pro: true, arch: true },
      { label: "Custom UI/UX Design System", free: false, pro: true, arch: true },
      { label: "Framer Motion Physics System", free: false, pro: true, arch: true },
      { label: "Bespoke Systems Architecture", free: false, pro: false, arch: true },
    ],
  },
  {
    group: "Performance & Privacy",
    rows: [
      { label: "Zero-Upload Local Processing", free: true, pro: true, arch: true },
      { label: "Light & Dark Theme Parity", free: true, pro: true, arch: true },
      { label: "Core Web Vitals Audit", free: false, pro: true, arch: true },
      { label: "AI Pipeline & MCP Connectors", free: false, pro: false, arch: true },
    ],
  },
  {
    group: "Collaboration & Support",
    rows: [
      { label: "GitHub Open Issues", free: true, pro: true, arch: true },
      { label: "30-Day Launch Support", free: false, pro: true, arch: true },
      { label: "Dedicated Weekly Advisory", free: false, pro: false, arch: true },
      { label: "Source Ownership & Handoff", free: "MIT", pro: "100%", arch: "100%" },
    ],
  },
];

export interface TestimonialItem {
  id: string;
  brand: string;
  quote: string;
  author: string;
  role: string;
  metric: string;
  metricLabel: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rohan-deshmukh",
    brand: "DevCircle Pune",
    quote:
      "GB Coder removed setup friction during our frontend workshops. Forty students booted React sandboxes in browser tabs in under 10 seconds with zero local Node errors.",
    author: "Rohan Deshmukh",
    role: "Workshop Lead · Pune",
    metric: "10x",
    metricLabel: "Faster workshop onboarding",
  },
  {
    id: "ananya-kulkarni",
    brand: "FinLegal Advisory",
    quote:
      "LS PDF lets our compliance team merge and redact sensitive client filings without uploading a single kilobyte to third-party servers. Clean, fast, and dependable.",
    author: "Ananya Kulkarni",
    role: "Operations Analyst · Mumbai",
    metric: "0 KB",
    metricLabel: "External data exposure",
  },
  {
    id: "vikram-patil",
    brand: "AgriSurvey MH",
    quote:
      "Bharat Land Converter solved the Guntha-to-Bigha confusion our surveyors faced across districts. Showing the state formula right below the result builds instant trust.",
    author: "Vikram Patil",
    role: "Civil Consultant · Solapur",
    metric: "100%",
    metricLabel: "Formula transparency",
  },
];

export const FAQS = [
  {
    question: "What is LadeStack and who builds it?",
    answer:
      "LadeStack is an independent developer and utility ecosystem founded by Girish Balaso Lade in Pune, India. It brings together 7+ browser-native tools—including GB Coder, LS PDF, MD2PDF, Bharat Land Converter, Swift Resume, and LS Image Compressor—designed around speed, utility, and local-first privacy.",
  },
  {
    question: "Do LS PDF or LS Image Compressor upload my files to a server?",
    answer:
      "No. Both utilities execute 100% locally inside your browser using WebAssembly, Web Workers, and OffscreenCanvas. Your PDFs, resumes, and images never leave your device.",
  },
  {
    question: "How does GB Coder run Node.js inside a browser tab?",
    answer:
      "GB Coder pairs Monaco Editor with WebContainers—a browser-native runtime powered by WebAssembly and SharedArrayBuffer—alongside IndexedDB workspace persistence so you can prototype and preview Vite or Node apps instantaneously.",
  },
  {
    question: "Are the LadeStack utilities really free to use?",
    answer:
      "Yes. Every core tool on ladestack.in is free without login walls, file-count tricks, or tracking cookies. Commercial engagements and custom MVP builds are offered separately for startups and teams.",
  },
  {
    question: "How can I collaborate with Girish Lade on a product or MVP?",
    answer:
      "You can explore the engagement tiers on the Pricing page or send your project brief via the Contact page or email admin@ladestack.in directly.",
  },
  {
    question: "Why does a mechanical engineering graduate build web ecosystems?",
    answer:
      "Training in mechanical engineering (Fabtech Technical Campus & SVERI's College of Engineering) instilled rigorous systems thinking, constraint analysis, and respect for real-world utility—principles that directly shape how LadeStack products are architected.",
  },
];
