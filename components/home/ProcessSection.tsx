"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import SectionTitle from "@/components/ui/SectionTitle";

const steps = [
  {
    number: 1,
    title: "무료 상담",
    description: "서비스 설명 및 방향 논의",
    time: "30분",
  },
  {
    number: 2,
    title: "심층 인터뷰",
    description: "인생 전반에 걸친 1:1 인터뷰",
    time: "6시간 이상",
  },
  {
    number: 3,
    title: "자서전 집필·완성",
    description: "전담 작가가 인터뷰를 토대로 집필",
    time: "2~4주",
  },
  {
    number: 4,
    title: "콘텐츠 플랜 수립",
    description: "서사 기반 콘텐츠 방향 및 채널 설정",
    time: "자서전 완성 후 선택",
  },
  {
    number: 5,
    title: "지속 발행",
    description: "매월 정기적으로 콘텐츠 제작·발행",
    time: "월 구독 방식",
  },
];

export default function ProcessSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="bg-cream py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="어떻게 만들어지나요" />

        {/* Timeline */}
        <div className="mt-16">
          {/* Desktop Timeline */}
          <div className="hidden lg:flex justify-between relative">
            {/* Connecting Line */}
            <div className="absolute top-8 left-0 right-0 h-0.5 bg-charcoal/20" />

            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex flex-col items-center text-center w-1/5"
              >
                {/* Number Circle */}
                <div className="w-16 h-16 bg-charcoal rounded-full flex items-center justify-center mb-4 relative z-10">
                  <span className="text-gold font-bold text-xl">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-serif font-bold text-lg text-charcoal mb-2">
                  {step.title}
                </h3>
                <p className="text-text-muted text-sm mb-2">
                  {step.description}
                </p>
                <span className="text-gold text-xs font-medium">
                  {step.time}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Mobile Timeline */}
          <div className="lg:hidden space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-6"
              >
                {/* Number Circle */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-charcoal rounded-full flex items-center justify-center">
                    <span className="text-gold font-bold">{step.number}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-0.5 h-12 bg-charcoal/20 mx-auto mt-2" />
                  )}
                </div>

                {/* Content */}
                <div className="pt-2">
                  <h3 className="font-serif font-bold text-lg text-charcoal">
                    {step.title}
                  </h3>
                  <p className="text-text-muted text-sm mt-1">
                    {step.description}
                  </p>
                  <span className="text-gold text-xs font-medium">
                    {step.time}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
