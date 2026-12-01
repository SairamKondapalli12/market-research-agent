import LandingNavbar from "@/components/landing/LandingNavbar";
import LandingFooter from "@/components/landing/LandingFooter";
import PricingCards from "@/components/landing/PricingCards";
import FAQAccordion from "@/components/landing/FAQAccordion";
import CTASection from "@/components/landing/CTASection";

export default function PricingPage() {
  return (
    <>
      <LandingNavbar />
      <main className="bg-onyx-50 pt-24 dark:bg-onyx-950">
        <PricingCards />
        <FAQAccordion />
        <CTASection />
      </main>
      <LandingFooter />
    </>
  );
}