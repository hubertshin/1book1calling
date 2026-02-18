import { Metadata } from "next";
import ContentPlanSection from "@/components/home/ContentPlanSection";
import ServiceFlowSection from "@/components/home/ServiceFlowSection";
import CtaSection from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "콘텐츠 구독 플랜 | 한권의 소명",
  description:
    "자서전에서 탄생한 서사로 매일 유권자와 대화하세요. 카카오톡, SNS 콘텐츠를 정기적으로 제작·발행합니다.",
};

export default function ContentPlanPage() {
  return (
    <div className="pt-20">
      <div className="bg-charcoal py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display italic text-lg text-gold/70 mb-4">
            Content Subscription
          </p>
          <h1 className="font-serif font-bold text-4xl md:text-5xl text-cream">
            콘텐츠 구독 플랜
          </h1>
          <p className="mt-4 text-cream/70 max-w-2xl mx-auto">
            자서전에서 탄생한 서사로, 나의 색깔을 담아 유권자와 소통하세요. <br />
            당신의 인생을 깊이 이해한 뒤 만드는 콘텐츠는 어떤 대행사도 흉내낼 수 없습니다.
          </p>
        </div>
      </div>
      <ServiceFlowSection />
      <ContentPlanSection />
      <CtaSection />
    </div>
  );
}
