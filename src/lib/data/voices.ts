import { TESTIMONIALS } from "@/content/site";
import type { SpeakerVoice, VoiceGroup } from "./types";

const ACCENTS = ["#3b5bd9", "#f5c518", "#e0492a", "#d8ff00"];

function classifySpeaker(role: string): VoiceGroup {
  const r = role.toLowerCase();
  if (r.includes("educator") || r.includes("author")) return "EDUCATORS";
  if (r.includes("founder") || r.includes("ceo") || r.includes("cto")) return "FOUNDERS";
  return "LEADERS";
}

const SEED_VOICES: SpeakerVoice[] = TESTIMONIALS.map((t, i) => ({
  id: t.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  name: t.name,
  role: t.role,
  quote: t.quote,
  photo: t.photo,
  alt: t.alt,
  accent: ACCENTS[i % ACCENTS.length],
  group: classifySpeaker(t.role),
  published: true,
  order: i + 1,
}));

/**
 * Fetches published speaker voices. Currently backed by local seed data;
 * replace with a database/CMS query when wiring the admin dashboard.
 */
export async function getVoices(): Promise<SpeakerVoice[]> {
  return SEED_VOICES.filter((v) => v.published !== false).sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0)
  );
}
