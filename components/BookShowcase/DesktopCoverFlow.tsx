"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { books } from "./bookData";

export default function DesktopCoverFlow() {
  const [activeIndex, setActiveIndex] = useState(4);
  const activeIndexRef = useRef(activeIndex);
  const containerRef = useRef<HTMLDivElement>(null);
  const isScrolling = useRef(false);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const accumulatedDelta = useRef(0);
  const boundaryScrollCount = useRef(0);
  const lastBoundaryDirection = useRef<"up" | "down" | null>(null);

  // Keep ref in sync with state
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const goToPrevious = useCallback(() => {
    setActiveIndex((prev) => {
      const newIndex = Math.max(0, prev - 1);
      return newIndex;
    });
  }, []);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => {
      const newIndex = Math.min(books.length - 1, prev + 1);
      return newIndex;
    });
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrevious();
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToPrevious, goToNext]);

  // Smooth wheel scrolling with accumulation
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      const currentIndex = activeIndexRef.current;
      const delta = e.deltaY + e.deltaX;
      const direction = delta > 0 ? "down" : "up";
      const isAtStart = currentIndex === 0;
      const isAtEnd = currentIndex === books.length - 1;

      // Check if at boundary and trying to scroll beyond
      const tryingToScrollBeyond =
        (isAtStart && direction === "up") || (isAtEnd && direction === "down");

      if (tryingToScrollBeyond) {
        // Track boundary scroll attempts
        if (lastBoundaryDirection.current === direction) {
          boundaryScrollCount.current += 1;
        } else {
          boundaryScrollCount.current = 1;
          lastBoundaryDirection.current = direction;
        }

        // After 2 attempts, let the page scroll naturally
        if (boundaryScrollCount.current >= 2) {
          return; // Don't prevent default - allow page scroll
        }
      } else {
        // Reset boundary tracking when not at boundary
        boundaryScrollCount.current = 0;
        lastBoundaryDirection.current = null;
      }

      e.preventDefault();

      // Accumulate delta for smoother control
      accumulatedDelta.current += delta;

      // Clear existing timeout
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }

      // Threshold to trigger navigation
      const threshold = 50;

      if (!isScrolling.current && Math.abs(accumulatedDelta.current) > threshold) {
        isScrolling.current = true;

        if (accumulatedDelta.current > 0) {
          goToNext();
        } else {
          goToPrevious();
        }

        // Reset accumulated delta
        accumulatedDelta.current = 0;

        // Debounce to prevent rapid firing
        scrollTimeout.current = setTimeout(() => {
          isScrolling.current = false;
        }, 250);
      }

      // Reset accumulated delta after inactivity
      scrollTimeout.current = setTimeout(() => {
        accumulatedDelta.current = 0;
      }, 100);
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", handleWheel);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, [goToNext, goToPrevious]);

  const getBookStyle = (index: number) => {
    const offset = index - activeIndex;
    const absOffset = Math.abs(offset);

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
      translateX = offset * 180;
      zIndex = 9;
      opacity = 0.9;
    } else if (absOffset === 2) {
      scale = 0.61;
      rotateY = offset > 0 ? -25 : 25;
      translateX = offset * 150;
      zIndex = 8;
      opacity = 0.7;
    } else {
      scale = 0.5;
      rotateY = offset > 0 ? -35 : 35;
      translateX = offset * 120;
      zIndex = 7 - absOffset;
      opacity = Math.max(0.3, 0.5 - absOffset * 0.1);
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
      ref={containerRef}
      className="relative h-[600px] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Section title */}
      <div className="text-center mb-8">
        <p className="font-display italic text-lg text-gold/70 mb-2">
          Our Works
        </p>
        <h2 className="font-serif font-bold text-2xl md:text-3xl text-cream">
          한권의 소명 자서전 예시
        </h2>
      </div>

      {/* Books container */}
      <div
        className="relative flex items-center justify-center w-full"
        style={{ perspective: "1200px" }}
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
                type: "spring",
                stiffness: 300,
                damping: 30,
                mass: 1,
              }}
              onClick={() => setActiveIndex(index)}
              whileHover={index !== activeIndex ? { scale: style.scale * 1.05 } : {}}
              aria-current={index === activeIndex ? "true" : undefined}
            >
              <div
                className="relative overflow-hidden rounded-sm"
                style={{
                  height: "360px",
                  width: "240px",
                  boxShadow: index === activeIndex
                    ? "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
                    : "0 10px 30px -10px rgba(0, 0, 0, 0.3)",
                }}
              >
                <Image
                  src={book.image}
                  alt={book.title}
                  fill
                  className="object-cover pointer-events-none select-none"
                  sizes="240px"
                  priority={Math.abs(index - activeIndex) <= 2}
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                />
                {/* Overlay to prevent interaction */}
                <div
                  className="absolute inset-0 z-10"
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                />
              </div>
              {/* Reflection effect */}
              <div
                className="absolute top-full left-0 right-0 h-20 opacity-20 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(200,200,200,0.4), transparent)",
                  transform: "scaleY(-0.3) translateY(-30%)",
                  filter: "blur(3px)",
                }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Shelf line */}
      <div className="absolute bottom-36 left-1/2 -translate-x-1/2 w-[80%] max-w-3xl h-px bg-gradient-to-r from-transparent via-cream/20 to-transparent" />

      {/* Title display */}
      <div className="absolute bottom-16 left-0 right-0 text-center h-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBook.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <h3 className="font-serif text-xl text-cream/90">{activeBook.title}</h3>
            {activeBook.subtitle && (
              <p className="font-light text-sm text-cream/50 mt-1">
                {activeBook.subtitle}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={goToPrevious}
        disabled={activeIndex === 0}
        className={`absolute left-8 top-1/2 -translate-y-1/2 p-3 rounded-full transition-all duration-300 ${
          activeIndex === 0
            ? "text-cream/20 cursor-not-allowed"
            : "text-gold hover:text-gold-light hover:bg-cream/5 hover:scale-110"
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
        className={`absolute right-8 top-1/2 -translate-y-1/2 p-3 rounded-full transition-all duration-300 ${
          activeIndex === books.length - 1
            ? "text-cream/20 cursor-not-allowed"
            : "text-gold hover:text-gold-light hover:bg-cream/5 hover:scale-110"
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
            className={`h-2 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "bg-gold w-6"
                : "bg-cream/30 hover:bg-cream/50 w-2"
            }`}
            aria-label={`Go to book ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-4 right-8 text-cream/30 text-xs flex items-center gap-2">
        <span>스크롤하여 탐색</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
        </svg>
      </div>
    </div>
  );
}
