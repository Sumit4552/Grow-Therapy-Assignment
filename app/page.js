import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FulfillingLife from "@/components/FulfillingLife";
import Specialties from "@/components/Specialties";
import HopeSection from "@/components/HopeSection";
import BioSection from "@/components/BioSection";
import FAQSection from "@/components/FAQSection";
import OfficeSection from "@/components/OfficeSection";
import BackgroundSection from "@/components/BackgroundSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FulfillingLife />

        <Specialties />
        <HopeSection />
        <BioSection />
        <FAQSection />
        <OfficeSection />
        <BackgroundSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
