import { Metadata } from "next";
import Link from "next/link";
import WhySection from "@/components/home/WhySection";
import CtaSection from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "소개 | 한권의 소명",
  description:
    "한권의 소명은 정치인 전용 자서전 제작 및 콘텐츠 구독 서비스입니다. 정치는 소명에서 시작되고, 소명은 기록에서 완성됩니다.",
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="bg-charcoal py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display italic text-lg text-gold/70 mb-4">
            About Us
          </p>
          <h1 className="font-serif font-bold text-4xl md:text-5xl text-cream mb-6">
            한권의 소명
          </h1>
          <p className="text-gold text-sm mb-8">by 한권의나</p>
          <p className="text-cream/80 text-xl max-w-2xl mx-auto leading-relaxed">
            정치는 소명에서 시작되고,
            <br />
            소명은 기록에서 완성됩니다.
          </p>
        </div>
      </div>

      {/* Philosophy */}
      <section className="bg-cream py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="font-display italic text-lg text-gold mb-2">
              Our Philosophy
            </p>
            <h2 className="font-serif font-bold text-3xl text-charcoal">
              브랜드 철학
            </h2>
          </div>

          <div className="space-y-8 text-text-dark leading-relaxed">
            <p>
              <strong className="text-charcoal">한권의 소명</strong>은 정치 출마자 전문
              자서전 및 콘텐츠 제작 서비스입니다.
            </p>
            <p>
              우리는 정치인에게 자서전이 단발성 결과물이 아니라, 나라는 사람이 담긴
              서사의 원천이라고 믿습니다. 자서전 제작 과정에서 축적된 한 사람의
              인생 서사를 기반으로, 유권자와의 지속적 소통을 위한 콘텐츠를
              만들어드립니다.
            </p>
            <p>
              일반 SNS 대행사는 트렌드로 콘텐츠를 만듭니다.
              <strong className="text-charcoal">한권의 소명</strong>은 당신의 인생
              서사로 만듭니다. 한 사람의 인생을 깊이 이해한 뒤 만드는 콘텐츠는 어떤
              대행사도 흉내낼 수 없습니다.
            </p>
          </div>

          {/* Core Values */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-charcoal/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📖</span>
              </div>
              <h3 className="font-serif font-bold text-lg text-charcoal mb-2">
                진정성
              </h3>
              <p className="text-sm text-text-muted">
                한 사람의 인생을 총체적으로 이해하는 자서전 제작 역량
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-charcoal/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔄</span>
              </div>
              <h3 className="font-serif font-bold text-lg text-charcoal mb-2">
                일관성
              </h3>
              <p className="text-sm text-text-muted">
                자서전을 기반으로 SNS·카카오톡 콘텐츠로 지속적으로 제작
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-charcoal/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="font-serif font-bold text-lg text-charcoal mb-2">
                접근성
              </h3>
              <p className="text-sm text-text-muted">
                대형 정치인이 아닌 입문 정치인·소규모 정당 후보부터
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Parent Brand */}
      <section className="bg-white py-20 border-t border-charcoal/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display italic text-lg text-gold mb-2">
            Parent Brand
          </p>
          <h2 className="font-serif font-bold text-3xl text-charcoal mb-6">
            한권의나
          </h2>
          <p className="text-text-muted mb-8 max-w-2xl mx-auto">
            <strong className="text-charcoal">한권의 소명</strong>은 일반인 대상 자서전 제작 전문 서비스 <strong className="text-charcoal">한권의 나</strong>의
            정치 전문 하위브랜드입니다.
          </p>
          <p className="text-text-muted mb-8 max-w-2xl mx-auto">
            삶을 기록하고 품격을 남기는 일, 당신의 이야기는
            세대를 잇는 유산이 됩니다.
          </p>
          <Link
            href="https://www.1book1me.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-gold hover:text-gold-light font-medium"
          >
            한권의나 웹사이트 방문
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </Link>
        </div>
      </section>

      <WhySection />
      <CtaSection />
    </div>
  );
}
