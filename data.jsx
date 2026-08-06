// data.jsx — default app data + storage helpers

const STORAGE_KEY = "studio:apps:v1";

const DEFAULT_APPS = [
  {
    id: "lumen",
    name: "Lumen",
    tagline: "A focus timer that respects your rhythm.",
    description:
      "Block out deep-work intervals with adaptive pacing, ambient soundscapes, and a calendar that learns when you actually concentrate.",
    category: "Productivity",
    status: "Live",
    year: 2025,
    platforms: ["macOS", "iOS"],
    accent: "oklch(0.65 0.20 32)",
    glyph: "L",
    metrics: [
      { k: "users", v: "24.1k" },
      { k: "rating", v: "4.8" },
      { k: "version", v: "2.3" },
    ],
    features: [
      "Adaptive Pomodoro intervals",
      "Calendar-aware scheduling",
      "Offline-first, end-to-end encrypted",
    ],
    link: "#",
  },
  {
    id: "tessera",
    name: "Tessera",
    tagline: "Notes as a living mosaic.",
    description:
      "A spatial canvas for ideas — drop text, links, sketches, and code into tiles that connect themselves. Built for thinking, not filing.",
    category: "Notes",
    status: "Live",
    year: 2024,
    platforms: ["Web", "macOS"],
    accent: "oklch(0.65 0.18 200)",
    glyph: "T",
    metrics: [
      { k: "tiles", v: "1.2M" },
      { k: "rating", v: "4.9" },
      { k: "version", v: "1.7" },
    ],
    features: [
      "Spatial, infinite canvas",
      "Auto-link related tiles",
      "Realtime collaboration",
    ],
    link: "#",
  },
  {
    id: "cinder",
    name: "Cinder",
    tagline: "A password manager that lives in your terminal.",
    description:
      "Keyboard-first, zero-knowledge vault with biometric unlock, age-encrypted sync, and a TUI that feels at home next to neovim.",
    category: "Security",
    status: "Beta",
    year: 2025,
    platforms: ["macOS", "Linux", "CLI"],
    accent: "oklch(0.62 0.21 28)",
    glyph: "C",
    metrics: [
      { k: "vaults", v: "8.4k" },
      { k: "rating", v: "—" },
      { k: "version", v: "0.9" },
    ],
    features: [
      "TUI + CLI, scriptable",
      "age + ssh-agent integration",
      "Self-hostable sync",
    ],
    link: "#",
  },
  {
    id: "drift",
    name: "Drift",
    tagline: "Slow journaling for fast lives.",
    description:
      "A markdown journal with daily prompts, gentle streaks, and weekly retrospectives stitched together by a quiet narrative AI.",
    category: "Journal",
    status: "Live",
    year: 2024,
    platforms: ["iOS", "Web"],
    accent: "oklch(0.65 0.16 140)",
    glyph: "D",
    metrics: [
      { k: "entries", v: "412k" },
      { k: "rating", v: "4.7" },
      { k: "version", v: "3.0" },
    ],
    features: [
      "Markdown-first composer",
      "Weekly auto-recaps",
      "Local-first, syncs via iCloud",
    ],
    link: "#",
  },
  {
    id: "kiln",
    name: "Kiln",
    tagline: "Build local-first dev environments in one file.",
    description:
      "Declarative dev shells — describe your stack in a single TOML and Kiln spins up containers, ports, env, and seed data with one command.",
    category: "Developer",
    status: "Beta",
    year: 2026,
    platforms: ["macOS", "Linux", "CLI"],
    accent: "oklch(0.7 0.17 80)",
    glyph: "K",
    metrics: [
      { k: "stacks", v: "1.1k" },
      { k: "rating", v: "—" },
      { k: "version", v: "0.4" },
    ],
    features: [
      "One-file dev environments",
      "Hot-reload across services",
      "Cloud-shareable previews",
    ],
    link: "#",
  },
  {
    id: "halo",
    name: "Halo",
    tagline: "A radically simple habit tracker.",
    description:
      "One screen, one ring per habit, one tap to log. No streaks-as-guilt, no charts you have to interpret — just gentle daily presence.",
    category: "Health",
    status: "Live",
    year: 2023,
    platforms: ["iOS", "watchOS"],
    accent: "oklch(0.65 0.20 320)",
    glyph: "H",
    metrics: [
      { k: "rings", v: "3.8M" },
      { k: "rating", v: "4.6" },
      { k: "version", v: "4.1" },
    ],
    features: [
      "One-tap habit logging",
      "Apple Watch complications",
      "Privacy-first, no accounts",
    ],
    link: "#",
  },
];

function loadApps() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APPS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_APPS;
    return parsed;
  } catch (e) {
    return DEFAULT_APPS;
  }
}

function saveApps(apps) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
  } catch (e) {}
}

function newAppTemplate() {
  return {
    id: "app-" + Math.random().toString(36).slice(2, 8),
    name: "",
    tagline: "",
    description: "",
    category: "Productivity",
    status: "In progress",
    year: new Date().getFullYear(),
    platforms: ["macOS"],
    accent: "oklch(0.65 0.20 32)",
    glyph: "",
    icon: null,
    appStoreUrl: "",
    metrics: [
      { k: "users", v: "—" },
      { k: "rating", v: "—" },
      { k: "version", v: "0.1" },
    ],
    features: [],
    link: "#",
  };
}

Object.assign(window, { DEFAULT_APPS, loadApps, saveApps, newAppTemplate, STORAGE_KEY });
