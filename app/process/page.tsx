import { Metadata } from "next";
import ProcessSection from "@/components/home/ProcessSection";
import CtaSection from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "제작 과정 | 한권의 소명",
  description:
    "무료 상담부터 자서전 완성, 콘텐츠 지속 발행까지. 한권의 소명의 체계적인 제작 프로세스를 안내합니다.",
};

export default function ProcessPage() {
  return (
    <div className="pt-20">
      <div className="bg-charcoal py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display italic text-lg text-gold/70 mb-4">
            Our Process
          </p>
          <h1 className="font-serif font-bold text-4xl md:text-5xl text-cream">
            제작 과정
          </h1>
          <p className="mt-4 text-cream/70 max-w-2xl mx-auto">
            무료 상담부터 자서전 완성, 콘텐츠 지속 발행까지.
            체계적인 프로세스로 당신의 소명을 기록합니다.
          </p>
        </div>
      </div>
      <ProcessSection />
      <CtaSection />
    </div>
  );
}
