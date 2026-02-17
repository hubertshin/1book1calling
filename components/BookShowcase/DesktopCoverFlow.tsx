"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { books } from "./bookData";

export default function DesktopCoverFlow() {
  const [activeIndex, setActiveIndex] = useState(4); // Start at center (index 4 = book 5)

  const goToPrevious = useCallback(() => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => Math.min(books.length - 1, prev + 1));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToPrevious, goToNext]);

  // Mouse wheel horizontal scroll
  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        if (e.deltaX > 0) goToNext();
        else goToPrevious();
      }
    },
    [goToNext, goToPrevious]
  );

  const getBookStyle = (index: number) => {
    const offset = index - activeIndex;
    const absOffset = Math.abs(offset);

    // Scale and height based on distance from center
    let scale = 1;
    let rotateY = 0;
    let translateX = 0;
    let zIndex = 10;
    let opacity = 1;

    if (absOffset === 0) {
      scale = 1;
      rotateY = 0;
      zIndex = 10;
      opacity = 1;
    } else if (absOffset === 1) {
      scale = 0.78;
      rotateY = offset > 0 ? -15 : 15;
      translateX = offset * 120;
      zIndex = 9;
      opacity = 0.85;
    } else if (absOffset === 2) {
      scale = 0.61;
      rotateY = offset > 0 ? -25 : 25;
      translateX = offset * 100;
      zIndex = 8;
      opacity = 0.65;
    } else {
      scale = 0.44;
      rotateY = offset > 0 ? -35 : 35;
      translateX = offset * 85;
      zIndex = 7 - absOffset;
      opacity = 0.45;
    }

    return {
      scale,
      rotateY,
      x: translateX,
      zIndex,
      opacity,
    };
  };

  const activeBook = books[activeIndex];

  return (
    <div
      className="relative h-[550px] flex flex-col items-center justify-center overflow-hidden"
      onWheel={handleWheel}
    >
      {/* Section label */}
      <p className="font-display italic text-lg text-gold/70 mb-8">
        Our Works
      </p>

      {/* Books container */}
      <div
        className="relative flex items-center justify-center"
        style={{ perspective: "1200px", width: "100%" }}
      >
        {books.map((book, index) => {
          const style = getBookStyle(index);
          return (
            <motion.div
              key={book.id}
              className="absolute cursor-pointer"
              style={{
                transformStyle: "preserve-3d",
                zIndex: style.zIndex,
              }}
              animate={{
                scale: style.scale,
                rotateY: style.rotateY,
                x: style.x,
                opacity: style.opacity,
              }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
              }}
              onClick={() => setActiveIndex(index)}
              aria-current={index === activeIndex ? "true" : undefined}
            >
              <div
                className="relative overflow-hidden rounded-sm shadow-2xl"
                style={{
                  height: "360px",
                  width: "240px",
                }}
              >
                <Image
                  src={book.image}
                  alt={book.title}
                  fill
                  className="object-cover"
                  sizes="240px"
                  priority={Math.abs(index - activeIndex) <= 2}
                />
              </div>
              {/* Reflection effect */}
              <div
                className="absolute top-full left-0 right-0 h-20 opacity-30"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(200,200,200,0.3), transparent)",
                  transform: "scaleY(-0.4) translateY(-50%)",
                  filter: "blur(2px)",
                }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Shelf line */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 w-[80%] max-w-3xl h-px bg-gradient-to-r from-transparent via-cream/20 to-transparent" />

      {/* Title display */}
      <div className="absolute bottom-12 left-0 right-0 text-center h-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBook.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="font-serif text-xl text-cream/90">{activeBook.title}</h3>
            <p className="font-light text-sm text-cream/50 mt-1">
              {activeBook.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={goToPrevious}
        disabled={activeIndex === 0}
        className={`absolute left-8 top-1/2 -translate-y-1/2 p-3 rounded-full transition-all ${
          activeIndex === 0
            ? "text-cream/20 cursor-not-allowed"
            : "text-gold hover:text-gold-light hover:bg-cream/5"
        }`}
        aria-label="Previous book"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={goToNext}
        disabled={activeIndex === books.length - 1}
        className={`absolute right-8 top-1/2 -translate-y-1/2 p-3 rounded-full transition-all ${
          activeIndex === books.length - 1
            ? "text-cream/20 cursor-not-allowed"
            : "text-gold hover:text-gold-light hover:bg-cream/5"
        }`}
        aria-label="Next book"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {books.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === activeIndex ? "bg-gold w-4" : "bg-cream/30 hover:bg-cream/50"
            }`}
            aria-label={`Go to book ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
