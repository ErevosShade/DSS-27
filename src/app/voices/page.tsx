import type { Metadata } from "next";
import VoicesPageClient from "@/components/pages/VoicesPageClient";
import { getVoices } from "@/lib/data/voices";

export const metadata: Metadata = {
  title: "Voices — Data Science Summit '27 | SDS BIT Mesra",
  description:
    "Past speakers, founders, AI leads, and educators from the Data Science Summit archive at BIT Mesra.",
};

export default async function VoicesPage() {
  const voices = await getVoices();
  return <VoicesPageClient initialVoices={voices} />;
}
