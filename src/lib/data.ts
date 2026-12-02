// ─── Identity ────────────────────────────────────────────────────────────────

export const site = {
  user: "tomer",
  host: "portfolio",
  version: "2.0",
  build: "2.0.0",
  year: 2026,
};

export const personalInfo = {
  name: "Tomer Levy",
  firstName: "TOMER",
  lastName: "LEVY",
  title: "Software Engineering Student",
  role: "SWE student, 3rd yr",
  oneLiner:
    "Backend & systems-oriented. I write C++ close to the metal, Python for agents that (mostly) don't hallucinate, and SQL that doesn't drop tables.",
  school: "Braude College",
  schoolUrl: "https://www.braude.ac.il",
  openTo: "backend / swe roles",
  funKey: "segfaults",
  funValue: "0 (today)",
  email: "tomerlevy0404@gmail.com",
  phone: "053-4242300",
  resumeUrl: "/resume.pdf",
  portrait: "/portrait.webp",
};

// ─── Social Links ────────────────────────────────────────────────────────────

export interface ConnectLink {
  platform: string;
  handle: string;
  href: string;
  external?: boolean;
}

export const connectLinks: ConnectLink[] = [
  {
    platform: "LinkedIn",
    handle: "in/tomer-levy",
    href: "https://www.linkedin.com/in/tomer-levy-10050a237/",
    external: true,
  },
  {
    platform: "GitHub",
    handle: "@TomerL44",
    href: "https://github.com/TomerL44?tab=repositories",
    external: true,
  },
  {
    platform: "Email",
    handle: "tomerlevy0404@gmail.com",
    href: "mailto:tomerlevy0404@gmail.com",
  },
  {
    platform: "Phone",
    handle: "053-4242300",
    href: "tel:+972534242300",
  },
];

// ─── Navigation ──────────────────────────────────────────────────────────────

export const sections = [
  { id: "top", index: "00", label: "index", path: "~/" },
  { id: "about", index: "01", label: "about", path: "~/about" },
  { id: "work", index: "02", label: "work", path: "~/work" },
  { id: "connect", index: "03", label: "connect", path: "~/connect" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

// ─── About ───────────────────────────────────────────────────────────────────

/** One line per entry, like a real file. Empty strings render as blank lines. */
export const aboutLines: string[] = [
  "# tomer levy",
  "",
  "3rd-year software engineering student @ braude.",
  "solid backend and system-oriented foundations.",
  "i like software that sits close to the metal.",
  "wrote a CHIP-8 emulator from scratch. for fun.",
  "now teaching LLM agents to stop inventing refunds.",
  "",
  "## history",
  "2024 → b.sc software engineering, braude (exp. 2028)",
  "2018 → computer networks manager, c4i corps",
  "2015 → computers & electronics, ort nahariya",
  "",
  "## status",
  "looking for a software / backend student role.",
];

export const aboutMeta = {
  name: "Tomer Levy",
  role: "Software Engineering Student",
  stack: ["C++", "Java", "Python", "SQL", "TypeScript"],
  interests: ["Low-level systems", "Agentic AI", "Backend"],
};

// ─── Projects ────────────────────────────────────────────────────────────────

export interface Project {
  title: string;
  tag: string;
  description: string;
  techBadges: string[];
  githubUrl: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    title: "CHIP-8 Emulator",
    tag: "Systems",
    description:
      "Cycle-accurate retro console emulator in modern C++20: all 35 opcodes, COSMAC VIP quirks, 600 Hz CPU clock, 64×32 framebuffer and 440 Hz square-wave audio via SDL2.",
    techBadges: ["C++20", "SDL2", "CMake", "Low-Level Systems", "Bitwise Ops"],
    githubUrl: "https://github.com/TomerL44/chip8-emulator",
  },
  {
    title: "Support Agent",
    tag: "AI Agent",
    description:
      "Stateful customer-support agent on a LangGraph state machine: intent classification, guarded SQLite tools, tool-first routing and human escalation for refunds over $50.",
    techBadges: ["Python", "LangGraph", "LangChain", "FastAPI", "SQLite", "Streamlit"],
    githubUrl: "https://github.com/TomerL44/AutonomousSupportAgent",
  },
  {
    title: "AI Compare",
    tag: "Full Stack",
    description:
      "Side-by-side benchmarking platform for AI models, coding assistants and media tools, with category leaderboards and multi-parameter filtering.",
    techBadges: ["React", "TypeScript", "Vite", "Node.js", "Tailwind CSS"],
    githubUrl: "https://github.com/TomerL44/ai-compare",
    liveUrl: "https://ai-compare-five-beryl.vercel.app",
  },
  {
    title: "MineSqweeper",
    tag: "Desktop",
    description:
      "Desktop Minesweeper in Java with a clean MVC architecture, FXML layouts, configurable boards and a recursive flood-fill that never freezes the UI thread.",
    techBadges: ["Java", "JavaFX", "FXML", "MVC", "Algorithms"],
    githubUrl: "https://github.com/TomerL44/MineSqweeper",
  },
  {
    title: "Green Zebra",
    tag: "Cloud / AI",
    description:
      "Orchid-care platform built by a 5-person team: live IoT telemetry into Firestore, ViT species classification and a TF-IDF RAG pipeline on Gemini 2.5 Flash.",
    techBadges: ["Python", "Gemini 2.5 Flash", "Vision Transformer", "Firestore", "RAG", "IoT"],
    githubUrl: "https://github.com/TomerL44/CloudCompEX",
  },
];

/** "https://github.com/x/y" → "github.com/x/y" */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

// ─── Boot sequence ───────────────────────────────────────────────────────────

export const bootLines: string[] = [
  "[ ok ] mounting /home/tomer",
  "[ ok ] loading modules: c++ java python sql",
  "[ ok ] linking ~/work (5 projects)",
  "[ ok ] compiling with -Wall -Werror",
  "[ ok ] calibrating coffee levels",
  "[ ok ] starting session",
];
