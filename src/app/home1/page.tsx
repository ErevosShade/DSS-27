import Preloader from "@/components/layout/Preloader";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import HeroAeterna from "@/components/sections/HeroAeterna";
import About from "@/components/sections/About";
import WhatsOn from "@/components/sections/WhatsOn";
import Events from "@/components/sections/Events";
import HowItWorks from "@/components/sections/HowItWorks";
import Passes from "@/components/sections/Passes";
import Testimonials from "@/components/sections/Testimonials";
import CallToAction from "@/components/sections/CallToAction";
import Faq from "@/components/sections/Faq";

export default function Home1Page() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <Nav />
      <main className="page">
        <HeroAeterna />
        <About />
        <WhatsOn />
        <Events />
        <HowItWorks />
        <Passes />
        <Testimonials />
        <CallToAction />
        <Faq />
        <Footer />
      </main>
    </>
  );
}
