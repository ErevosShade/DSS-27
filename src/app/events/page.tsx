import type { Metadata } from "next";
import EventsPageClient from "@/components/pages/EventsPageClient";
import { getEvents } from "@/lib/data/events";

export const metadata: Metadata = {
  title: "Events — Data Science Summit '27 | SDS BIT Mesra",
  description:
    "Explore Hack & Forge, Coder's Cup, Render Replicas, Feature Selection Relay, Speaker's Session, and past DSS benchmarks.",
};

export default async function EventsPage() {
  const events = await getEvents();
  return <EventsPageClient initialEvents={events} />;
}
