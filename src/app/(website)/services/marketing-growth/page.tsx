import MetricDrivenHero from "@/Components/Services/Marketing/MetricDrivenHero";
import GrowthCalculatorWidget from "@/Components/Services/Marketing/GrowthCalculatorWidget";
import ChannelBreakdown from "@/Components/Services/Marketing/ChannelBreakdown";
import FunnelVisualization from "@/Components/Services/Marketing/FunnelVisualization";
import CampaignCaseStudies from "@/Components/Services/Marketing/CampaignCaseStudies";
import GrowthExperimentBacklog from "@/Components/Services/Marketing/GrowthExperimentBacklog";
import ChannelMixStrategy from "@/Components/Services/Marketing/ChannelMixStrategy";
import ContentEngineBreakdown from "@/Components/Services/Marketing/ContentEngineBreakdown";
import AttributionDashboard from "@/Components/Services/Marketing/AttributionDashboard";
import AutomationShowcase from "@/Components/Services/Marketing/AutomationShowcase";
import CompetitiveIntelligence from "@/Components/Services/Marketing/CompetitiveIntelligence";
import Credibility from "@/Components/Common/Credibility";
import ROISection from "@/Components/Common/ROISection";
import Testimonials from "@/Components/Common/Testimonials";
import ContactForm from "@/Components/Common/ContactForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketing & Growth | Snappy Tales",
  description: "Demand Generation Engine. Data-driven, performance-focused growth.",
};

export default function MarketingGrowthPage() {
  return (
    <main className="bg-white text-black dark:bg-[#0A0A0A] dark:text-white min-h-screen services-page">
      <MetricDrivenHero />
      <GrowthCalculatorWidget />
      <ChannelBreakdown />
      <FunnelVisualization />
      <CampaignCaseStudies />
      <GrowthExperimentBacklog />
      <ChannelMixStrategy />
      <ContentEngineBreakdown />
      <AttributionDashboard />
      <AutomationShowcase />
      <CompetitiveIntelligence />
      
      {/* Shared Sections */}
      <Credibility />
      <ROISection />
      <Testimonials />
      <ContactForm />
    </main>
  );
}
