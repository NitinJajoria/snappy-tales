import StrategicHero from "@/Components/Services/GTM/StrategicHero";
import GtmFrameworkVisualization from "@/Components/Services/GTM/GtmFrameworkVisualization";
import StageBasedRoadmap from "@/Components/Services/GTM/StageBasedRoadmap";
import AlignmentWorkshopPreview from "@/Components/Services/GTM/AlignmentWorkshopPreview";
import IcpDefinitionTool from "@/Components/Services/GTM/IcpDefinitionTool";
import MessagingMatrix from "@/Components/Services/GTM/MessagingMatrix";
import PricingStrategyFramework from "@/Components/Services/GTM/PricingStrategyFramework";
import SalesEnablementToolkit from "@/Components/Services/GTM/SalesEnablementToolkit";
import FeedbackLoopDesign from "@/Components/Services/GTM/FeedbackLoopDesign";
import OperatingRhythmCalendar from "@/Components/Services/GTM/OperatingRhythmCalendar";
import GrowthLeverIdentification from "@/Components/Services/GTM/GrowthLeverIdentification";
import Credibility from "@/Components/Common/Credibility";
import ROISection from "@/Components/Common/ROISection";
import Testimonials from "@/Components/Common/Testimonials";
import ContactForm from "@/Components/Common/ContactForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "GTM & Scaling Strategy | Snappy Tales",
  description: "Strategic Orchestration. Your roadmap from zero to breakout traction.",
};

export default function GtmScalingStrategyPage() {
  return (
    <main className="bg-white text-black dark:bg-[#0A0A0A] dark:text-white min-h-screen services-page">
      <StrategicHero />
      <GtmFrameworkVisualization />
      <StageBasedRoadmap />
      <AlignmentWorkshopPreview />
      <IcpDefinitionTool />
      <MessagingMatrix />
      <PricingStrategyFramework />
      <SalesEnablementToolkit />
      <FeedbackLoopDesign />
      <OperatingRhythmCalendar />
      <GrowthLeverIdentification />
      
      {/* Shared Sections */}
      <Credibility />
      <ROISection />
      <Testimonials />
      <ContactForm />
    </main>
  );
}
