import type { EventDossier } from "./types";

const SEED_EVENTS: EventDossier[] = [
  {
    id: "hack-and-forge",
    num: "01",
    title: "Hack & Forge",
    category: "HACKATHON",
    tag: "24H FLAGSHIP HACKATHON",
    accent: "#3b5bd9",
    panelLabel: "HACK & FORGE · 24H",
    status: "OPEN SOURCE",
    description:
      "24-hour flagship hackathon built around open-ended real-world problem statements, rapid experimentation, and open-source prototype shipping. Opens with a 50-question qualifier covering Linear Algebra, Probability, ML, and Deep Learning before the 2-day final build.",
    specs: [
      { label: "DURATION", value: "24 HRS" },
      { label: "INIT ROUND", value: "50 Qs" },
      { label: "PRIZE POOL", value: "₹50K" },
      { label: "FLOW", value: "IDEATE → BUILD → SHIP" },
    ],
    published: true,
    order: 1,
  },
  {
    id: "coders-cup",
    num: "02",
    title: "Coder's Cup",
    category: "CONTESTS",
    tag: "CP CONTEST · BRACKET",
    accent: "#f5c518",
    panelLabel: "CP CONTEST · BRACKET",
    status: "ELITE DUELS",
    description:
      "Individual competitive programming contest structured in 4×10 groups battling on speed and accuracy. The top 2 performers from each group (Top 8) advance into head-to-head 1v1 coding duels.",
    specs: [
      { label: "FORMAT", value: "4 × 10 GROUPS" },
      { label: "FINALS", value: "TOP 8 → 1v1 DUELS" },
      { label: "MODE", value: "INDIVIDUAL" },
      { label: "FOCUS", value: "SPEED & ACCURACY" },
    ],
    published: true,
    order: 2,
  },
  {
    id: "speakers-session",
    num: "03",
    title: "Speaker's Session",
    category: "SESSIONS",
    tag: "KEYNOTE · Q&A",
    accent: "#d8ff00",
    panelLabel: "KEYNOTE · Q&A",
    status: "500+ EXPECTED",
    description:
      "Industry and AI pioneers share applied engineering perspectives, production lessons, and live audience Q&A on campus at BIT Mesra.",
    specs: [
      { label: "ATTENDANCE", value: "500+ EXPECTED" },
      { label: "FORMAT", value: "KEYNOTE + LIVE Q&A" },
      { label: "ACCESS", value: "OPEN TO SUMMIT" },
      { label: "VENUE", value: "BIT MESRA" },
    ],
    published: true,
    order: 3,
  },
  {
    id: "render-replicas",
    num: "04",
    title: "Render Replicas",
    category: "CONTESTS",
    tag: "AI PROMPTING",
    accent: "#e0492a",
    panelLabel: "RENDER REPLICAS · 1H",
    status: "TEAMS 1–2",
    description:
      "A 1-hour AI prompt engineering contest where solo participants or pairs iterate on prompts to recreate an original target image with precision.",
    specs: [
      { label: "DURATION", value: "1 HOUR" },
      { label: "TEAM SIZE", value: "1–2 MEMBERS" },
      { label: "DISCIPLINE", value: "PROMPT ENGINEERING" },
      { label: "GOAL", value: "TARGET FIDELITY" },
    ],
    published: true,
    order: 4,
  },
  {
    id: "feature-selection-relay",
    num: "05",
    title: "Feature Selection Relay",
    category: "CONTESTS",
    tag: "STRATEGY RELAY",
    accent: "#3b5bd9",
    panelLabel: "FEATURE RELAY · 2 ROUNDS",
    status: "SQUADS 3–5",
    description:
      "Two-round physical strategy challenge combining a high-speed dash for high-impact features with objective matching under team coordination.",
    specs: [
      { label: "ROUNDS", value: "2 ROUNDS" },
      { label: "TEAM SIZE", value: "3–5 SQUAD" },
      { label: "FORMAT", value: "PHYSICAL + STRATEGY" },
      { label: "FOCUS", value: "FEATURE IMPACT" },
    ],
    published: true,
    order: 5,
  },
  {
    id: "legacy-benchmarks",
    num: "06",
    title: "Past Edition Benchmarks",
    category: "LEGACY",
    tag: "DSS '23 – '24 ARCHIVE",
    accent: "#f5c518",
    panelLabel: "DSS ARCHIVE · BENCHMARKS",
    status: "VERIFIED",
    description:
      "Companion formats from previous editions at BIT Mesra: Power Plot (12-hour dataset storytelling sprint, ₹10K prizes, Venue 233/237), Data Hunt & Charades (200+ players, CAT Hall, ₹9K combined), Tech Quiz, and Treasure Trail (Mehak Canteen).",
    specs: [
      { label: "POWER PLOT", value: "12H · ₹10K PRIZES" },
      { label: "DATA HUNT", value: "200+ PLAYERS · ₹4K" },
      { label: "DATA CHARADES", value: "CAT HALL · ₹5K" },
      { label: "COMPANION", value: "TECH QUIZ & TRAIL" },
    ],
    published: true,
    order: 6,
  },
];

/**
 * Fetches published events. Currently backed by local seed data;
 * replace with a database/CMS query when wiring the admin dashboard.
 */
export async function getEvents(): Promise<EventDossier[]> {
  return SEED_EVENTS.filter((e) => e.published !== false).sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0)
  );
}

export async function getEventBySlug(slug: string): Promise<EventDossier | undefined> {
  const events = await getEvents();
  return events.find((e) => e.id === slug);
}
