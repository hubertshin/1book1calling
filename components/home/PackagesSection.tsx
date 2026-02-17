"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";

const packages = [
  {
    name: "스타터 패키지",
    target: "초보 정치인 · 시구의원 희망자",
    price: "500만원~",
    duration: "3주",
    pages: "120p",
    prints: "100부",
    features: [
      "1:1 맞춤 집필",
      "인터뷰 3시간 x 2회",
      "무선 제본",
      "교정 1회",
      "PDF 파일",
      "콘텐츠 구독 입문 플랜 할인",
    ],
    popular: false,
  },
  {
    name: "프로 패키지",
    target: "기초단체장 · 재선 준비 의원",
    price: "800만원~",
    duration: "4주",
    pages: "200p",
    prints: "500부",
    features: [
      "작가 + 시니어 편집",
      "인터뷰 3시간 x 3회",
      "프리미엄 양장 제본",
      "교정 2회",
      "PDF + ePub",
      "출판기념회 자문 포함",
      "콘텐츠 구독 정기 플랜 1개월 무료",
      "납기 지연 시 30% 환급 보장",
    ],
    popular: true,
  },
  {
    name: "프리미엄 패키지",
    target: "광역단체장 · 광역의원",
    price: "1,500만원~",
    duration: "6주",
    pages: "300p",
    prints: "1000부",
    features: [
      "전담 제작팀",
      "인터뷰 무제한",
      "하드커버 고급 양장",
      "교정 무제한",
      "전 포맷 파일",
      "출판기념회 토털 기획",
      "콘텐츠 구독 토털 플랜 3개월 포함",
      "현장 납품 포함",
    ],
    popular: false,
  },
];

export default function PackagesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="packages" className="bg-cream py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="자서전 패키지"
          englishText="Autobiography Packages"
        />

        {/* Package Cards */}
        <div className="mt-16 grid lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative rounded-2xl overflow-hidden ${
                pkg.popular
                  ? "bg-charcoal text-cream"
                  : "bg-white border border-charcoal/10"
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute top-4 right-4">
                  <span className="bg-gold text-charcoal text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-8">
                {/* Header */}
                <div className="mb-6">
                  <h3
                    className={`font-serif font-bold text-2xl mb-2 ${
                      pkg.popular ? "text-cream" : "text-charcoal"
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`text-sm ${
                      pkg.popular ? "text-cream/70" : "text-text-muted"
                    }`}
                  >
                    {pkg.target}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-gold font-bold text-3xl">
                    {pkg.price}
                  </span>
                </div>

                {/* Specs */}
                <div
                  className={`flex gap-4 text-sm mb-6 pb-6 border-b ${
                    pkg.popular ? "border-cream/20" : "border-charcoal/10"
                  }`}
                >
                  <div>
                    <span
                      className={pkg.popular ? "text-cream/50" : "text-text-muted"}
                    >
                      완성
                    </span>
                    <p
                      className={`font-semibold ${
                        pkg.popular ? "text-cream" : "text-charcoal"
                      }`}
                    >
                      {pkg.duration}
                    </p>
                  </div>
                  <div>
                    <span
                      className={pkg.popular ? "text-cream/50" : "text-text-muted"}
                    >
                      페이지
                    </span>
                    <p
                      className={`font-semibold ${
                        pkg.popular ? "text-cream" : "text-charcoal"
                      }`}
                    >
                      {pkg.pages}
                    </p>
                  </div>
                  <div>
                    <span
                      className={pkg.popular ? "text-cream/50" : "text-text-muted"}
                    >
                      인쇄
                    </span>
                    <p
                      className={`font-semibold ${
                        pkg.popular ? "text-cream" : "text-charcoal"
                      }`}
                    >
                      {pkg.prints}
                    </p>
                  </div>
                </div>

                {/* Collapsible Details Toggle */}
                <button
                  onClick={() => toggleExpand(index)}
                  className={`w-full flex items-center justify-between py-3 mb-4 transition-colors ${
                    pkg.popular
                      ? "text-cream/80 hover:text-cream"
                      : "text-text-muted hover:text-charcoal"
                  }`}
                >
                  <span className="text-sm font-medium">상세 포함 내역</span>
                  <motion.svg
                    animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </motion.svg>
                </button>

                {/* Collapsible Features */}
                <AnimatePresence>
                  {expandedIndex === index && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-3 mb-8 overflow-hidden"
                    >
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <svg
                            className="w-5 h-5 flex-shrink-0 mt-0.5 text-gold"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span
                            className={`text-sm ${
                              pkg.popular ? "text-cream/80" : "text-text-dark"
                            }`}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>

                {/* CTA */}
                <Link
                  href="#contact"
                  className={`block text-center py-3 rounded-full font-semibold transition-colors ${
                    pkg.popular
                      ? "bg-gold hover:bg-gold-light text-charcoal"
                      : "bg-charcoal hover:bg-charcoal-deep text-cream"
                  }`}
                >
                  상담 신청
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
