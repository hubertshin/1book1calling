"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { books } from "./bookData";

export default function MobileArcScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const bookRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const containerRect = container.getBoundingClientRect();
      const containerCenter = containerRect.top + containerRect.height / 2;

      let closestIndex = 0;
      let closestDistance = Infinity;

      bookRefs.current.forEach((bookRef, index) => {
        if (!bookRef) return;
        const bookRect = bookRef.getBoundingClientRect();
        const bookCenter = bookRect.top + bookRect.height / 2;
        const distance = Math.abs(bookCenter - containerCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
    };

    // Use passive listener for better scroll performance
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getBookStyle = (index: number) => {
    const offset = index - activeIndex;
    const absOffset = Math.abs(offset);

    // Arc calculation: x-offset based on position
    const maxOffset = 60;
    const positionRatio = absOffset / (books.length / 2);
    const arcOffset = Math.sin(positionRatio * Math.PI) * maxOffset;

    let scale = 1;
    let translateX = 0;
    let opacity = 1;

    if (absOffset === 0) {
      scale = 1;
      translateX = 0;
      opacity = 1;
    } else if (absOffset === 1) {
      scale = 0.75;
      translateX = -30;
      opacity = 0.8;
    } else if (absOffset === 2) {
      scale = 0.6;
      translateX = -50;
      opacity = 0.6;
    } else {
      scale = 0.5;
      translateX = -arcOffset;
      opacity = 0.4;
    }

    return { scale, translateX, opacity };
  };

  const activeBook = books[activeIndex];

  return (
    <div ref={containerRef} className="py-12">
      {/* Section label */}
      <p className="font-display italic text-lg text-gold/70 text-center mb-8">
        Our Works
      </p>

      {/* Books container */}
      <div className="flex flex-col items-center gap-6 px-4">
        {books.map((book, index) => {
          const style = getBookStyle(index);
          const isActive = index === activeIndex;

          return (
            <motion.div
              key={book.id}
              ref={(el) => {
                bookRefs.current[index] = el;
              }}
              className="relative"
              animate={{
                scale: style.scale,
                x: style.translateX,
                opacity: style.opacity,
              }}
              transition={{
                duration: 0.4,
                ease: "easeOut",
              }}
              style={{
                width: isActive ? "60%" : "50%",
                maxWidth: "280px",
              }}
            >
              <div className="relative aspect-[2/3] overflow-hidden rounded-sm shadow-xl">
                <Image
                  src={book.image}
                  alt={book.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 60vw, 280px"
                />
              </div>

              {/* Title below active book */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 text-center"
                  >
                    <h3 className="font-serif text-lg text-cream/90">
                      {book.title}
                    </h3>
                    <p className="font-light text-xs text-cream/50 mt-1">
                      {book.subtitle}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Current position indicator */}
      <div className="fixed bottom-4 left-4 bg-charcoal-deep/80 backdrop-blur-sm rounded-full px-3 py-1.5 z-50">
        <span className="text-gold text-sm font-medium">
          {activeIndex + 1} / {books.length}
        </span>
      </div>
    </div>
  );
}
