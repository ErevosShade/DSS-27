import type { Metadata } from "next";
import EventsPageClient from "@/components/pages/EventsPageClient";

export const metadata: Metadata = {
  title: "Events — Data Science Summit '27 | SDS BIT Mesra",
  description:
    "Explore Hack & Forge, Coder's Cup, Render Replicas, Feature Selection Relay, Speaker's Session, and past DSS benchmarks.",
};

export default function EventsPage() {
  return <EventsPageClient />;
}
