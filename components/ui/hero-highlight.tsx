"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Aceternity-style text highlight with a soft sweeping pastel marker fill.
 */
export function Highlight({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.span
      initial={{ backgroundSize: "0% 100%" }}
      animate={{ backgroundSize: "100% 100%" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
      style={{
        backgroundRepeat: "no-repeat",
        backgroundPosition: "left center",
        display: "inline",
      }}
      className={cn(
        "relative inline-block rounded-lg bg-gradient-to-r from-[#A7A4FC]/45 via-[#E8C7FE]/50 to-[#F9D3C8]/65 px-2 py-0.5 text-stone-900 dark:from-[#A673FC]/35 dark:via-[#A7A4FC]/25 dark:to-[#F9D3C8]/28 dark:text-zinc-50",
        className
      )}
    >
      {children}
    </motion.span>
  );
}
