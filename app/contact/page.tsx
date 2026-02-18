import { Metadata } from "next";
import CtaSection from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "무료 상담 | 한권의 소명",
  description:
    "무료 상담을 통해 귀하의 상황에 맞는 서비스를 안내해드립니다. 48시간 내에 담당자가 연락드립니다.",
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <div className="bg-charcoal py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display italic text-lg text-gold/70 mb-4">
            Contact Us
          </p>
          <h1 className="font-serif font-bold text-4xl md:text-5xl text-cream">
            무료 상담
          </h1>
          <p className="mt-4 text-cream/70 max-w-2xl mx-auto">
            무료 상담을 통해 귀하의 상황에 맞는 서비스를 안내해드립니다.
          </p>
        </div>
      </div>

      {/* Contact Info */}
      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-charcoal/5">
              <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-gold"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 1.78.47 3.44 1.28 4.89L2 22l5.23-1.28C8.68 21.53 10.3 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.53 0-2.97-.38-4.22-1.05l-.3-.17-3.13.77.78-3.01-.19-.31C4.38 14.97 4 13.53 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" />
                </svg>
              </div>
              <h3 className="font-serif font-bold text-xl text-charcoal mb-2">
                카카오톡 채널
              </h3>
              <p className="text-text-muted text-sm mb-4">
                가장 빠른 상담을 원하시면 카카오톡 채널로 문의해주세요.
              </p>
              <a
                href="http://pf.kakao.com/_xabkWn"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-gold hover:text-gold-light font-medium text-sm"
              >
                채널 추가하기
                <svg
                  className="ml-1 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-charcoal/5">
              <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-gold"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="font-serif font-bold text-xl text-charcoal mb-2">
                이메일
              </h3>
              <p className="text-text-muted text-sm mb-4">
                자세한 문의사항은 이메일로 보내주세요.
              </p>
              <a
                href="mailto:contact@somyeong.kr"
                className="inline-flex items-center text-gold hover:text-gold-light font-medium text-sm"
              >
                onebookoneme@gmail.com
                <svg
                  className="ml-1 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
