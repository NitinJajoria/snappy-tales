import PrestigeHero from "@/Components/Services/Accelerator/PrestigeHero";
import FundraisingJourneyMap from "@/Components/Services/Accelerator/FundraisingJourneyMap";
import InvestorNetworkShowcase from "@/Components/Services/Accelerator/InvestorNetworkShowcase";
import PitchDeckTeardown from "@/Components/Services/Accelerator/PitchDeckTeardown";
import FounderCoachingProgram from "@/Components/Services/Accelerator/FounderCoachingProgram";
import WarmIntroProcess from "@/Components/Services/Accelerator/WarmIntroProcess";
import FundraisingPrepChecklist from "@/Components/Services/Accelerator/FundraisingPrepChecklist";
import PitchSimulationStudio from "@/Components/Services/Accelerator/PitchSimulationStudio";
import CapitalCalendar from "@/Components/Services/Accelerator/CapitalCalendar";
import InvestorMatchingTool from "@/Components/Services/Accelerator/InvestorMatchingTool";
import FounderResourcesHub from "@/Components/Services/Accelerator/FounderResourcesHub";
import SuccessStoriesShowcase from "@/Components/Services/Accelerator/SuccessStoriesShowcase";
import ExclusiveAccessCta from "@/Components/Services/Accelerator/ExclusiveAccessCta";
import Credibility from "@/Components/Common/Credibility";
import ROISection from "@/Components/Common/ROISection";
import Testimonials from "@/Components/Common/Testimonials";
import ContactForm from "@/Components/Common/ContactForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accelerator Support & Investor Connect | Snappy Tales",
  description: "Capital & Network Access. Unlock the right doors.",
};

export default function AcceleratorPage() {
  return (
    <main className="bg-white text-black dark:bg-[#050505] dark:text-white min-h-screen services-page">
      <PrestigeHero />
      <FundraisingJourneyMap />
      <InvestorNetworkShowcase />
      <PitchDeckTeardown />
      <FounderCoachingProgram />
      <WarmIntroProcess />
      <FundraisingPrepChecklist />
      <PitchSimulationStudio />
      <CapitalCalendar />
      <InvestorMatchingTool />
      <FounderResourcesHub />
      <SuccessStoriesShowcase />
      <ExclusiveAccessCta />
      
      {/* Shared Sections */}
      <Credibility />
      <ROISection />
      <Testimonials />
      <ContactForm />
    </main>
  );
}
