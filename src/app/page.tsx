import Testimonials from "@/components/sections/Testimonials";
import PartnerCarousel from "@/components/panels/PartnerCarousel";
import Faq from "@/components/sections/Faq";
import CallToAction from "@/components/sections/CallToAction";
import Journey from "@/components/hero/Journey";
import Society from "@/components/sections/Society";
import About from "@/components/sections/About";
import Events from "@/components/sections/Events";
import { getEvents } from "@/lib/data/events";

export default async function HomePage() {
  const events = await getEvents();
  return (
    <>
      <Journey>
        <About />
      </Journey>
      <Society />
      <Events events={events.filter((event) => event.category !== "LEGACY")} />
      <Testimonials />
      <PartnerCarousel />
      <Faq />
      <CallToAction />
    </>
  );
}
