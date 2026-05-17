import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import FeaturedCollection from "./components/FeaturedCollection";
import ImpactNumbers from "./components/ImpactNumbers";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import SustainabilityReport from "./components/SustainabilityReport";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <FeaturedCollection />
        <ImpactNumbers />
        <Process />
        <Testimonials />
        <SustainabilityReport />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
