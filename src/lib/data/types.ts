export type TrackCategory = "HACKATHON" | "CONTESTS" | "SESSIONS" | "LEGACY";

export interface EventSpec {
  label: string;
  value: string;
}

export interface EventDossier {
  id: string;
  num: string;
  title: string;
  category: TrackCategory;
  tag: string;
  accent: string;
  panelLabel: string;
  status: string;
  description: string;
  specs: EventSpec[];
  published?: boolean;
  order?: number;
}

export type VoiceGroup = "FOUNDERS" | "LEADERS" | "EDUCATORS";

export interface SpeakerVoice {
  id: string;
  name: string;
  role: string;
  quote: string;
  photo: string;
  alt: string;
  accent: string;
  group: VoiceGroup;
  published?: boolean;
  order?: number;
}
