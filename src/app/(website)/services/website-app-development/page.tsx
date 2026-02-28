import HeroWithLiveDemo from "@/Components/Services/WebDev/HeroWithLiveDemo";
import TechStackShowcase from "@/Components/Services/WebDev/TechStackShowcase";
import ProjectShowcaseSlider from "@/Components/Services/WebDev/ProjectShowcaseSlider";
import BuildProcessTimeline from "@/Components/Services/WebDev/BuildProcessTimeline";
import FeatureMatrixTable from "@/Components/Services/WebDev/FeatureMatrixTable";
import TechnologyDeepDive from "@/Components/Services/WebDev/TechnologyDeepDive";
import DeveloperTestimonialCarousel from "@/Components/Services/WebDev/DeveloperTestimonialCarousel";
import LaunchChecklist from "@/Components/Services/WebDev/LaunchChecklist";
import GithubStats from "@/Components/Services/WebDev/GithubStats";
import ApiIntegrationShowcase from "@/Components/Services/WebDev/ApiIntegrationShowcase";
import Credibility from "@/Components/Common/Credibility";
import ROISection from "@/Components/Common/ROISection";
import Testimonials from "@/Components/Common/Testimonials";
import ContactForm from "@/Components/Common/ContactForm";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Website & App Development | Snappy Tales",
	description:
		"Product Engineering Excellence. We build fast, scalable, and stunning digital products.",
};

export default function WebsiteAppDevelopmentPage() {
	return (
		<main className="bg-white text-black dark:bg-[#0A0A0A] dark:text-white min-h-screen services-page">
			<HeroWithLiveDemo />
			<TechStackShowcase />
			<ProjectShowcaseSlider />
			<BuildProcessTimeline />
			<FeatureMatrixTable />
			<TechnologyDeepDive />
			{/* <DeveloperTestimonialCarousel /> */}
			<LaunchChecklist />
			<GithubStats />
			<ApiIntegrationShowcase />

			{/* Shared Sections */}
			<Credibility />
			<ROISection />
			<Testimonials />
			<ContactForm />
		</main>
	);
}
