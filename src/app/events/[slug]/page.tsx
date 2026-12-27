import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventDetailClient from "@/components/pages/EventDetailClient";
import { getEventBySlug, getEvents } from "@/lib/data/events";

export const dynamicParams = false;

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((e) => ({ slug: e.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Event Not Found — DSS '27" };
  return {
    title: `${event.title} — Data Science Summit '27 | SDS BIT Mesra`,
    description: event.description,
  };
}

export default async function EventSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();
  return <EventDetailClient event={event} />;
}
