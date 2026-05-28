import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BusinessModels from "@/components/BusinessModels";
import Services from "@/components/Services";
import StatsShowcase from "@/components/StatsShowcase";
import DesignDNA from "@/components/DesignDNA";
import WhyUs from "@/components/WhyUs";
import ProcessTimeline from "@/components/ProcessTimeline";
import TeamSection from "@/components/TeamSection";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import ScrollControls from "@/components/ScrollControls";
import TerminalIntro from "@/components/TerminalIntro";

export default function Home() {
  return (
    <>
      <TerminalIntro />
      <ScrollControls />
      <Navbar />
      <main id="main-content">
        <Hero />
        <BusinessModels />
        <Services />
        <StatsShowcase />
        <DesignDNA />
        <WhyUs />
        <ProcessTimeline />
        <TeamSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
