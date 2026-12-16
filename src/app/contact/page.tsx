import type { Metadata } from "next";
import ContactPageClient from "@/components/pages/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact — Data Science Summit '27 | SDS BIT Mesra",
  description:
    "Contact the Society for Data Science at BIT Mesra, Ranchi for DSS '27 sponsorships, speaking, and registrations.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
