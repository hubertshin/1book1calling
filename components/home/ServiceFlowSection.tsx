"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import SectionTitle from "@/components/ui/SectionTitle";

const flowSteps = [
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
    title: "자서전 제작",
    description:
      "인터뷰를 통해 한 사람의 인생을 총체적으로 기록합니다. 말투, 가치관, 정치 소명까지 한 권의 책으로 압축합니다.",
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
        />
      </svg>
    ),
    title: "서사 아카이브 구축",
    description:
      "자서전 제작 과정에서 쌓인 서사가 모든 콘텐츠의 원천이 됩니다.",
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    ),
    title: "콘텐츠 지속 발행",
    description:
      "카카오톡, 인스타그램, 페이스북 등 정치인만의 목소리로 유권자와 매일 대화합니다.",
  },
];

export default function ServiceFlowSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-cream py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="한번 기록하면 매일 콘텐츠가 됩니다"
          englishText="From One Book to Every Story"
        />

        {/* Flow Steps */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 relative">
          {flowSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              {/* Arrow between steps (desktop only) */}
              {index < flowSteps.length - 1 && (
                <div className="hidden md:block absolute top-12 -right-4 z-10">
                  <svg
                    className="w-8 h-8 text-gold"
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
                </div>
              )}

              <div className="bg-white rounded-2xl p-8 shadow-sm border border-charcoal/5 h-full">
                <div className="w-16 h-16 bg-charcoal/5 rounded-2xl flex items-center justify-center text-charcoal mb-6">
                  {step.icon}
                </div>
                <h3 className="font-serif font-bold text-xl text-charcoal mb-3">
                  {step.title}
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4">
            <div className="w-12 h-px bg-gold" />
            <p className="font-serif text-charcoal italic text-lg">
              &ldquo;내 색깔이 없는 메세지로 유권자들에게 당신의 진심을 전달할 수 있습니까?
              <br className="hidden sm:block" />
              당신의 인생이 담긴 메세지로 소통하세요.&rdquo;
            </p>
            <div className="w-12 h-px bg-gold" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
