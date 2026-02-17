import HeroSection from "@/components/home/HeroSection";
import { BookShowcase } from "@/components/BookShowcase";
import ServiceFlowSection from "@/components/home/ServiceFlowSection";
import WhySection from "@/components/home/WhySection";
import PackagesSection from "@/components/home/PackagesSection";
import ContentPlanSection from "@/components/home/ContentPlanSection";
import ProcessSection from "@/components/home/ProcessSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import CtaSection from "@/components/home/CtaSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BookShowcase />
      <ServiceFlowSection />
      <WhySection />
      <PackagesSection />
      <ContentPlanSection />
      <ProcessSection />
      <ReviewsSection />
      <CtaSection />
    </>
  );
}
