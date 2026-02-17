"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";

interface FormData {
  name: string;
  phone: string;
  purpose: string;
  relationship: string;
  relationshipOther?: string;
}

const relationshipOptions = [
  { value: "본인", label: "자서전 주인공 본인" },
  { value: "정당관계자", label: "주인공 소속 정당 관계자" },
  { value: "사무관", label: "주인공 사무실 사무관" },
  { value: "기타", label: "기타" },
];

export default function CtaSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const selectedRelationship = watch("relationship");

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/[^\d]/g, "");
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 7) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    e.target.value = formatted;
  };

  const onSubmit = async (data: FormData) => {
    const submissionData = {
      ...data,
      relationship:
        data.relationship === "기타"
          ? `기타: ${data.relationshipOther}`
          : data.relationship,
    };

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbyfXmRN-e7WpNVvksWn93bQU3L2vh1btpXP9JlC6IZXjkOw6EgHxm2EFKe994lO3Dmi/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submissionData),
        }
      );

      setIsSubmitted(true);
      reset();
    } catch (error) {
      console.error("Form submission error:", error);
      alert("제출 중 오류가 발생했습니다. 다시 시도해주세요.");
    }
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
              {/* Name and Phone */}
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
                        value: /^\d{3}-\d{4}-\d{4}$/,
                        message: "올바른 전화번호를 입력해주세요 (010-0000-0000)",
                      },
                    })}
                    type="tel"
                    id="phone"
                    onChange={handlePhoneChange}
                    maxLength={13}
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

              {/* Purpose */}
              <div>
                <label
                  htmlFor="purpose"
                  className="block text-sm font-medium text-charcoal mb-2 text-left"
                >
                  자서전 제작 목적{" "}
                  <span className="font-normal text-text-muted">
                    (목표하시는 선거가 있다면 구체적으로 언급해주세요.)
                  </span>
                </label>
                <input
                  {...register("purpose", {
                    required: "제작 목적을 입력해주세요",
                  })}
                  type="text"
                  id="purpose"
                  placeholder="예: 2026년 지방선거 출마 준비"
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.purpose
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-200 focus:ring-gold"
                  } focus:outline-none focus:ring-2 transition-colors`}
                />
                {errors.purpose && (
                  <p className="mt-1 text-sm text-red-500 text-left">
                    {errors.purpose.message}
                  </p>
                )}
              </div>

              {/* Relationship */}
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3 text-left">
                  상담 신청자와 자서전 주인공의 관계
                </label>
                <div className="space-y-2">
                  {relationshipOptions.map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center gap-3 cursor-pointer text-left"
                    >
                      <input
                        {...register("relationship", {
                          required: "관계를 선택해주세요",
                        })}
                        type="radio"
                        value={option.value}
                        className="w-4 h-4 text-gold border-gray-300 focus:ring-gold"
                      />
                      <span className="text-sm text-charcoal">
                        {option.label}
                      </span>
                    </label>
                  ))}
                </div>
                {selectedRelationship === "기타" && (
                  <input
                    {...register("relationshipOther", {
                      required:
                        selectedRelationship === "기타"
                          ? "관계를 입력해주세요"
                          : false,
                    })}
                    type="text"
                    placeholder="관계를 입력해주세요"
                    className="mt-3 w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-gold focus:outline-none focus:ring-2 transition-colors"
                  />
                )}
                {errors.relationship && (
                  <p className="mt-1 text-sm text-red-500 text-left">
                    {errors.relationship.message}
                  </p>
                )}
                {errors.relationshipOther && (
                  <p className="mt-1 text-sm text-red-500 text-left">
                    {errors.relationshipOther.message}
                  </p>
                )}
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
