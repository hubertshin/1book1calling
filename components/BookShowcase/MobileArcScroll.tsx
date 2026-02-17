"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { books } from "./bookData";

export default function MobileArcScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(activeIndex);
  const [touchStart, setTouchStart] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const boundarySwipeCount = useRef(0);
  const lastBoundaryDirection = useRef<"up" | "down" | null>(null);

  // Keep ref in sync with state
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => Math.min(books.length - 1, prev + 1));
  }, []);

  const goToPrevious = useCallback(() => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  }, []);

  // Touch handlers for swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientY);
    setIsDragging(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const touchEnd = e.changedTouches[0].clientY;
    const diff = touchStart - touchEnd;
    const direction = diff > 0 ? "down" : "up";
    const isAtStart = activeIndex === 0;
    const isAtEnd = activeIndex === books.length - 1;

    if (Math.abs(diff) > 50) {
      const tryingToSwipeBeyond =
        (isAtStart && direction === "up") || (isAtEnd && direction === "down");

      if (tryingToSwipeBeyond) {
        if (lastBoundaryDirection.current === direction) {
          boundarySwipeCount.current += 1;
        } else {
          boundarySwipeCount.current = 1;
          lastBoundaryDirection.current = direction;
        }
        // Don't navigate, let natural scroll happen after threshold
      } else {
        boundarySwipeCount.current = 0;
        lastBoundaryDirection.current = null;
        if (diff > 0) {
          goToNext();
        } else {
          goToPrevious();
        }
      }
    }
    setIsDragging(false);
  };

  // Wheel handler for scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      const currentIndex = activeIndexRef.current;
      const direction = e.deltaY > 0 ? "down" : "up";
      const isAtStart = currentIndex === 0;
      const isAtEnd = currentIndex === books.length - 1;

      const tryingToScrollBeyond =
        (isAtStart && direction === "up") || (isAtEnd && direction === "down");

      if (tryingToScrollBeyond) {
        if (lastBoundaryDirection.current === direction) {
          boundarySwipeCount.current += 1;
        } else {
          boundarySwipeCount.current = 1;
          lastBoundaryDirection.current = direction;
        }

        if (boundarySwipeCount.current >= 2) {
          return; // Allow page scroll
        }
      } else {
        boundarySwipeCount.current = 0;
        lastBoundaryDirection.current = null;
      }

      e.preventDefault();
      if (e.deltaY > 20) {
        goToNext();
      } else if (e.deltaY < -20) {
        goToPrevious();
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [goToNext, goToPrevious]);

  const getBookStyle = (index: number) => {
    const offset = index - activeIndex;
    const absOffset = Math.abs(offset);

    // Position in arc
    let scale = 1;
    let translateY = 0;
    let translateX = 0;
    let opacity = 1;
    let zIndex = 10;

    if (absOffset === 0) {
      // Center/active book
      scale = 1;
      translateY = 0;
      translateX = 0;
      opacity = 1;
      zIndex = 10;
    } else if (absOffset === 1) {
      scale = 0.7;
      translateY = offset * 140;
      translateX = -25;
      opacity = 0.7;
      zIndex = 9;
    } else if (absOffset === 2) {
      scale = 0.5;
      translateY = offset * 110;
      translateX = -45;
      opacity = 0.5;
      zIndex = 8;
    } else {
      scale = 0.4;
      translateY = offset * 90;
      translateX = -55;
      opacity = 0.3;
      zIndex = 7 - absOffset;
    }

    return { scale, translateY, translateX, opacity, zIndex };
  };

  const activeBook = books[activeIndex];

  return (
    <div
      ref={containerRef}
      className="relative h-[100svh] min-h-[500px] overflow-hidden flex flex-col items-center justify-center"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Section label */}
      <p className="absolute top-8 left-0 right-0 font-display italic text-lg text-gold/70 text-center">
        Our Works
      </p>

      {/* Books stack */}
      <div className="relative w-full h-[350px] flex items-center justify-center">
        {books.map((book, index) => {
          const style = getBookStyle(index);

          return (
            <motion.div
              key={book.id}
              className="absolute"
              animate={{
                scale: style.scale,
                y: style.translateY,
                x: style.translateX,
                opacity: style.opacity,
              }}
              transition={{
                duration: 0.4,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              style={{
                zIndex: style.zIndex,
                width: "55%",
                maxWidth: "220px",
              }}
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-sm shadow-2xl">
                <Image
                  src={book.image}
                  alt={book.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 55vw, 220px"
                  priority={Math.abs(index - activeIndex) <= 2}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Title display - fixed below books */}
      <div className="absolute bottom-24 left-0 right-0 text-center px-4">
        <motion.div
          key={activeBook.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="font-serif text-xl text-cream/90">{activeBook.title}</h3>
          {activeBook.subtitle && (
            <p className="font-light text-sm text-cream/50 mt-1">
              {activeBook.subtitle}
            </p>
          )}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-cream/40"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
        <span className="text-cream/40 text-xs">스와이프하여 탐색</span>
      </div>

      {/* Progress dots */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
        {books.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === activeIndex ? "bg-gold h-4" : "bg-cream/30"
            }`}
            aria-label={`Go to book ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
