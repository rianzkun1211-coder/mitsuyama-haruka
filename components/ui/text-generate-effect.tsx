"use client";

import { useEffect } from "react";
import { motion, stagger, useAnimate } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Aceternity-style Text Generate Effect that softly reveals words sequentially.
 */
export function TextGenerateEffect({
  words,
  className,
  duration = 0.45,
}: {
  words: string;
  className?: string;
  duration?: number;
}) {
  const [scope, animate] = useAnimate();
  const wordsArray = words.split(" ");

  useEffect(() => {
    animate(
      "span",
      { opacity: 1, filter: "blur(0px)" },
      { duration, delay: stagger(0.035) }
    );
  }, [animate, duration, words]);

  return (
    <div className={cn("font-normal", className)}>
      <motion.p ref={scope} className="leading-relaxed">
        {wordsArray.map((word, idx) => (
          <motion.span
            key={`${word}-${idx}`}
            initial={{ opacity: 0, filter: "blur(4px)" }}
            className="inline-block"
          >
            {word}
            {idx < wordsArray.length - 1 ? "\u00A0" : ""}
          </motion.span>
        ))}
      </motion.p>
    </div>
  );
}
