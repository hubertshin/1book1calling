"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Badge from "@/components/ui/Badge";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const stats = [
  { label: "자서전 제작", value: "전담 작가 1:1" },
  { label: "콘텐츠 구독", value: "월 구독 서비스" },
  { label: "100%", value: "진정성 기반 콘텐츠" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-charcoal pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          className="flex flex-col items-center text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <Badge className="mb-8">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
              </span>
              정치인 전용 · 자서전 + 콘텐츠
            </Badge>
          </motion.div>

          {/* English subtitle */}
          <motion.p
            variants={itemVariants}
            className="font-display italic text-lg md:text-xl text-gold/70 mb-4"
          >
            Your Calling Becomes History
          </motion.p>

          {/* Main headline */}
          <motion.h1
            variants={itemVariants}
            className="font-serif font-bold text-4xl md:text-6xl lg:text-7xl text-cream leading-tight"
          >
            당신의 <span className="text-gold">소명</span>이
            <br />
            역사가 됩니다
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-lg md:text-xl text-cream/80 font-light max-w-2xl"
          >
            자서전으로 당신의 서사를 완성하고,
            <br className="hidden sm:block" />
            콘텐츠로 매일 유권자와 대화하세요.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-gold hover:bg-gold-light text-charcoal font-semibold rounded-full transition-colors"
            >
              무료 상담 신청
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
            <Link
              href="#packages"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-cream text-cream hover:bg-cream/10 font-normal rounded-full transition-colors"
            >
              서비스 보기
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-16 pt-8 border-t border-cream/20 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <span className="text-gold font-semibold text-lg">
                  {stat.label}
                </span>
                <span className="text-cream/80 text-sm mt-1">{stat.value}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream/5 to-transparent pointer-events-none" />
    </section>
  );
}
