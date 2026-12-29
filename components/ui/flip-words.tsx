"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Aceternity-style Flip Words component for gently cycling descriptive words.
 */
export function FlipWords({
  words,
  duration = 3200,
  className,
}: {
  words: string[];
  duration?: number;
  className?: string;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const startNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % words.length);
  }, [words.length]);

  useEffect(() => {
    const timer = setInterval(startNext, duration);
    return () => clearInterval(timer);
  }, [startNext, duration]);

  const currentWord = words[currentIndex] ?? words[0];

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={currentWord}
        initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className={cn(
          "inline-block font-serif italic font-normal text-stone-700 dark:text-zinc-200",
          className
        )}
      >
        {currentWord}
      </motion.span>
    </AnimatePresence>
  );
}
