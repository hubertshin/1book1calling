"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";

interface FormData {
  name: string;
  phone: string;
}

export default function CtaSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // Log the form data (in production, this would send to a webhook or API)
    console.log("Form submitted:", data);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitted(true);
    reset();
  };

  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-gold to-gold-light py-24"
      ref={ref}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-charcoal mb-4">
            지금 시작해도 늦지 않습니다
          </h2>
          <p className="text-charcoal/80 mb-12">
            무료 상담을 통해 귀하의 상황에 맞는
            <br className="sm:hidden" /> 서비스를 안내해드립니다.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl p-8 shadow-xl"
        >
          {isSubmitted ? (
            <div className="py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-green-600"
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
              </div>
              <h3 className="font-serif font-bold text-xl text-charcoal mb-2">
                상담 신청이 완료되었습니다
              </h3>
              <p className="text-text-muted">곧 연락드리겠습니다.</p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="mt-6 text-gold hover:text-gold-light font-medium text-sm"
              >
                다시 신청하기
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-charcoal mb-2 text-left"
                  >
                    이름
                  </label>
                  <input
                    {...register("name", { required: "이름을 입력해주세요" })}
                    type="text"
                    id="name"
                    placeholder="홍길동"
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.name
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-200 focus:ring-gold"
                    } focus:outline-none focus:ring-2 transition-colors`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-500 text-left">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-charcoal mb-2 text-left"
                  >
                    전화번호
                  </label>
                  <input
                    {...register("phone", {
                      required: "전화번호를 입력해주세요",
                      pattern: {
                        value: /^[0-9-]+$/,
                        message: "올바른 전화번호를 입력해주세요",
                      },
                    })}
                    type="tel"
                    id="phone"
                    placeholder="010-1234-5678"
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.phone
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-200 focus:ring-gold"
                    } focus:outline-none focus:ring-2 transition-colors`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-500 text-left">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-charcoal hover:bg-charcoal-deep text-cream font-semibold rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "처리 중..." : "무료 상담 신청하기"}
              </button>

              <div className="text-sm text-text-muted space-y-1">
                <p>48시간 내에 담당자가 연락드립니다.</p>
                <p>모든 상담 내용은 철저히 비밀이 보장됩니다.</p>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
