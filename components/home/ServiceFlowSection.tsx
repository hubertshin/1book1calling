"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import SectionTitle from "@/components/ui/SectionTitle";

const flowSteps = [
  {
    image: "/serviceflow/serviceflow_01.webp",
    title: "자서전 제작",
    description:
      "인터뷰를 통해 한 사람의 인생을 총체적으로 기록합니다. 말투, 가치관, 정치 소명까지 한 권의 책으로 압축합니다.",
  },
  {
    image: "/serviceflow/serviceflow_02.webp",
    title: "서사 아카이브 구축",
    description:
      "자서전 제작 과정에서 쌓인 서사가 모든 콘텐츠의 원천이 됩니다.",
  },
  {
    image: "/serviceflow/serviceflow_03.webp",
    title: "콘텐츠 지속 발행",
    description:
      "카카오톡, 인스타그램, 페이스북 등 나의 색깔과 목소리가 담긴 메세지로 유권자와 소통합니다.",
  },
];

export default function ServiceFlowSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-cream py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="한번의 기록이 수십개의 콘텐츠가 됩니다"
          englishText="From One Book to Every Story"
        />

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 text-center"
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
              <div className="bg-white rounded-2xl shadow-sm border border-charcoal/5 h-full overflow-hidden flex flex-col">
                {/* Card Image */}
                <div
                  className="relative w-full aspect-video"
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                >
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover pointer-events-none select-none"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                  />
                </div>
                {/* Card Content */}
                <div className="p-8 flex-1">
                  <h3 className="font-serif font-bold text-xl text-charcoal mb-3">
                    {step.title}
                  </h3>
                  <p className="text-text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
