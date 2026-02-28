import VisualHero from "@/Components/Services/Branding/VisualHero";
import PhilosophyStatement from "@/Components/Services/Branding/PhilosophyStatement";
import BeforeAfterSlider from "@/Components/Services/Branding/BeforeAfterSlider";
import DesignSystemBreakdown from "@/Components/Services/Branding/DesignSystemBreakdown";
import MoodboardGallery from "@/Components/Services/Branding/MoodboardGallery";
import DesignProcessVisualized from "@/Components/Services/Branding/DesignProcessVisualized";
import UiInteractionPlayground from "@/Components/Services/Branding/UiInteractionPlayground";
import BrandApplicationShowcase from "@/Components/Services/Branding/BrandApplicationShowcase";
import ColorPsychology from "@/Components/Services/Branding/ColorPsychology";
import TypographySpecimen from "@/Components/Services/Branding/TypographySpecimen";
import DesignTeamIntro from "@/Components/Services/Branding/DesignTeamIntro";
import Credibility from "@/Components/Common/Credibility";
import ROISection from "@/Components/Common/ROISection";
import Testimonials from "@/Components/Common/Testimonials";
import ContactForm from "@/Components/Common/ContactForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Branding & UI/UX Design | Snappy Tales",
  description: "Visual Language Creation. Brands that feel before they read.",
};

export default function BrandingPage() {
  return (
    <main className="bg-white text-black dark:bg-[#0A0A0A] dark:text-white min-h-screen services-page">
      <VisualHero />
      <PhilosophyStatement />
      <BeforeAfterSlider />
      <DesignSystemBreakdown />
      <MoodboardGallery />
      <DesignProcessVisualized />
      <UiInteractionPlayground />
      <BrandApplicationShowcase />
      <ColorPsychology />
      <TypographySpecimen />
      <DesignTeamIntro />
      
      {/* Shared Sections */}
      <Credibility />
      <ROISection />
      <Testimonials />
      <ContactForm />
    </main>
  );
}
