"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";

const plans = [
  {
    name: "입문 플랜",
    price: "월 11만원",
    features: [
      "카카오톡 메시지 4건/월",
      "명절·계절 인사, 의정 소식 등",
      "자서전 기반 이미지 콘텐츠 2건/월",
    ],
    recommended: false,
  },
  {
    name: "정기 플랜",
    price: "월 22만원",
    features: [
      "카카오톡 메시지 4건/월",
      "SNS 콘텐츠 8건/월",
      "카드뉴스 · 글귀 · 이미지",
      "인스타그램, 페이스북, 블로그 최적화",
      "자서전 기반 영상 콘텐츠 1건/월",
    ],
    recommended: true,
  },
  {
    name: "토털 플랜",
    price: "월 55만원",
    features: [
      "카카오톡 메시지 8건/월",
      "SNS 콘텐츠 20건/월",
      "전담 매니저 배정",
      "개인 웹사이트 제작 및 관리",
    ],
    recommended: false,
  },
];

const contentTypes = [
  "명절·절기 인사",
  "의정 활동 소식",
  "정치적 소명 글귀",
  "자서전 기반 영상",
  "SNS 카드뉴스",
];

export default function ContentPlanSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="content-plan" className="bg-charcoal py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="콘텐츠 구독 플랜"
          englishText="Content Subscription"
          dark
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-cream/80 max-w-2xl mx-auto mb-4"
        >
          자서전에서 탄생한 서사로, 나의 색깔을 담아 유권자와 소통하세요.
          <br />
          인생을 깊이 이해한 뒤 만드는 콘텐츠는 어떤 대행사도 흉내낼 수 없습니다.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-gold text-sm mb-12"
        >
          ※ 콘텐츠 구독 플랜은 자서전 제작 고객에게만 제공됩니다.
        </motion.p>

        {/* Plan Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
              className={`relative rounded-2xl p-8 ${plan.recommended
                ? "bg-gold text-charcoal"
                : "bg-charcoal-deep border border-cream/10"
                }`}
            >
              {/* Recommended Badge */}
              {plan.recommended && (
                <div className="absolute top-4 right-4">
                  <span className="bg-charcoal text-cream text-xs font-semibold px-3 py-1 rounded-full">
                    인기 추천
                  </span>
                </div>
              )}

              <h3
                className={`font-serif font-bold text-xl mb-4 ${plan.recommended ? "text-charcoal" : "text-cream"
                  }`}
              >
                {plan.name}
              </h3>

              <p
                className={`text-2xl font-bold mb-6 ${plan.recommended ? "text-charcoal" : "text-gold"
                  }`}
              >
                {plan.price}
              </p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span
                      className={`text-lg ${plan.recommended ? "text-charcoal/70" : "text-gold"
                        }`}
                    >
                      ·
                    </span>
                    <span
                      className={`text-sm ${plan.recommended ? "text-charcoal/80" : "text-cream/80"
                        }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`block text-center py-3 rounded-full font-semibold transition-colors ${plan.recommended
                  ? "bg-charcoal hover:bg-charcoal-deep text-cream"
                  : "bg-gold hover:bg-gold-light text-charcoal"
                  }`}
              >
                시작하기
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Content Types */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <p className="text-cream/70 mb-4">이런 콘텐츠를 만들어드립니다</p>
          <div className="flex flex-wrap justify-center gap-3">
            {contentTypes.map((type, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-cream/10 text-cream text-sm rounded-full"
              >
                {type}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
