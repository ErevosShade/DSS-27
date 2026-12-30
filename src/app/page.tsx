import Preloader from "@/components/layout/Preloader";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import HeroReveal from "@/components/hero/HeroReveal";
import About from "@/components/sections/About";
import Events from "@/components/sections/Events";
import HowItWorks from "@/components/sections/HowItWorks";
import Passes from "@/components/sections/Passes";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";

export default function HomePage() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <Nav />
      <main className="page">
        <HeroReveal />
        <About />
        <Events />
        <HowItWorks />
        <Passes />
        <Testimonials />
        <Faq />
        <Footer />
      </main>
    </>
  );
}
