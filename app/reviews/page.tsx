import { Metadata } from "next";
import ReviewsSection from "@/components/home/ReviewsSection";
import CtaSection from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "후기 | 한권의 소명",
  description:
    "한권의 소명과 함께한 정치인들의 생생한 후기를 확인하세요.",
};

export default function ReviewsPage() {
  return (
    <div className="pt-20">
      <div className="bg-charcoal py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display italic text-lg text-gold/70 mb-4">
            Testimonials
          </p>
          <h1 className="font-serif font-bold text-4xl md:text-5xl text-cream">
            후기
          </h1>
          <p className="mt-4 text-cream/70 max-w-2xl mx-auto">
            한권의 소명과 함께한 정치인들의 생생한 이야기입니다.
          </p>
        </div>
      </div>
      <ReviewsSection />
      <CtaSection />
    </div>
  );
}
