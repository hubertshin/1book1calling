"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import SectionTitle from "@/components/ui/SectionTitle";

const reviews = [
  {
    quote:
      "처음엔 내 이야기가 책이 될 수 있을까 걱정했습니다. 인터뷰 후 원고를 받아보니, 내가 왜 정치를 하려는지가 너무나 선명하게 정리되어 있었어요.",
    author: "기초의원 출마 준비 중, 40대 직장인",
  },
  {
    quote:
      "자서전 제작 후 콘텐츠 구독까지 이어졌는데, 매달 발행되는 카카오 메시지가 지역 주민들한테 진짜 내 이야기처럼 들린다는 피드백이 많았습니다.",
    author: "현역 시의원, 재선 준비 중",
  },
  {
    quote:
      "은퇴 후 정치를 생각하고 있었는데, 내 인생을 정리하는 과정 자체가 정치적 소명을 확인하는 시간이 됐습니다.",
    author: "은퇴 후 지방 출마 준비 중, 60대",
  },
  {
    quote:
      "소규모 정당 후보라 큰 컨설팅사는 엄두도 못 냈는데, 한권의 소명은 처음부터 끝까지 우리 같은 사람을 위해 만들어진 서비스 같았습니다.",
    author: "소규모 정당 구의원 출마 희망",
  },
];

export default function ReviewsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="reviews" className="bg-charcoal py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="함께한 정치인들의 이야기" dark />

        {/* Review Cards */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-charcoal-deep rounded-2xl p-8 border border-cream/10 relative"
            >
              {/* Quote Mark */}
              <span className="absolute top-6 left-8 text-5xl text-gold/30 font-serif">
                &ldquo;
              </span>

              <div className="pt-8">
                <p className="text-cream/90 leading-relaxed mb-6">
                  {review.quote}
                </p>
                <p className="text-gold text-sm">— {review.author}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
