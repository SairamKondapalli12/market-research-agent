import LandingNavbar from "@/components/landing/LandingNavbar";
import LandingFooter from "@/components/landing/LandingFooter";
import Hero from "@/components/landing/Hero";
import TrustBar from "@/components/landing/TrustBar";
import FeatureGrid from "@/components/landing/FeatureGrid";
import HowItWorks from "@/components/landing/HowItWorks";
import DemoPreview from "@/components/landing/DemoPreview";
import Testimonials from "@/components/landing/Testimonials";
import PricingCards from "@/components/landing/PricingCards";
import FAQAccordion from "@/components/landing/FAQAccordion";
import CTASection from "@/components/landing/CTASection";

export default function LandingPage() {
  return (
    <>
      <LandingNavbar />
      <main className="bg-onyx-50 dark:bg-onyx-950">
        <Hero />
        <TrustBar />
        <FeatureGrid />
        <HowItWorks />
        <DemoPreview />
        <Testimonials />
        <PricingCards />
        <FAQAccordion />
        <CTASection />
      </main>
      <LandingFooter />
    </>
  );
}