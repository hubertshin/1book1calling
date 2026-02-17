import { Metadata } from "next";
import PackagesSection from "@/components/home/PackagesSection";
import CtaSection from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "자서전 패키지 | 한권의 소명",
  description:
    "초보 정치인부터 광역의원까지, 맞춤형 자서전 패키지를 제공합니다. 스타터, 프로, 프리미엄 패키지 중 선택하세요.",
};

export default function PackagesPage() {
  return (
    <div className="pt-20">
      <div className="bg-charcoal py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display italic text-lg text-gold/70 mb-4">
            Autobiography Packages
          </p>
          <h1 className="font-serif font-bold text-4xl md:text-5xl text-cream">
            자서전 패키지
          </h1>
          <p className="mt-4 text-cream/70 max-w-2xl mx-auto">
            당신의 이야기가 가장 강력한 출사표입니다.
            초보 정치인부터 광역의원까지, 맞춤형 패키지를 제공합니다.
          </p>
        </div>
      </div>
      <PackagesSection />
      <CtaSection />
    </div>
  );
}
