"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Image as ImageIcon } from "lucide-react";
import { cn, toCssAspectRatio } from "@/lib/utils";
import type { ArtworkItem } from "@/data/profile";

/**
 * Aceternity-style Card Hover Effect with arbitrary aspect-ratio placeholders.
 */
export function HoverEffect({
  items,
  className,
}: {
  items: ArtworkItem[];
  className?: string;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const pillId = useId();

  return (
    <div
      className={cn(
        "grid grid-cols-1 items-start gap-3 md:grid-cols-2",
        className
      )}
    >
      {items.map((item, idx) => (
        <a
          key={item.title ?? `placeholder-${idx}`}
          href={item.href ?? "#"}
          aria-label={
            item.title ?? item.credit ?? `Commission slot ${idx + 1} placeholder`
          }
          className="group relative block w-full p-2"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 block h-full w-full rounded-3xl bg-[#E8C7FE]/35 dark:bg-[#A7A4FC]/15"
                layoutId={`hoverPill-${pillId}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.2 } }}
                exit={{ opacity: 0, transition: { duration: 0.18, delay: 0.06 } }}
              />
            )}
          </AnimatePresence>

          <div className="relative z-10 overflow-hidden rounded-2xl border border-stone-200/80 bg-white/85 p-3 transition-colors duration-200 group-hover:border-stone-300/80 dark:border-[#A7A4FC]/20 dark:bg-[#14112A]/75 dark:group-hover:border-[#A7A4FC]/35">
            <div
              style={{ aspectRatio: toCssAspectRatio(item.aspectRatio) }}
              className="flex w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border border-dashed border-stone-300 bg-gradient-to-br from-[#A7A4FC]/22 via-[#F6EDE6]/80 to-[#F9D3C8]/30 text-stone-600 dark:border-[#A7A4FC]/25 dark:from-[#14112A]/65 dark:via-[#1d1633]/65 dark:to-[#2A1924]/65 dark:text-zinc-300"
            >
              <ImageIcon className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
              {item.credit && (
                <span className="font-mono text-xs">{item.credit}</span>
              )}
            </div>
            {item.title && (
              <div className="px-1 pt-3 pb-1">
                <h3 className="text-sm font-medium text-stone-800 dark:text-zinc-200">
                  {item.title}
                </h3>
              </div>
            )}
          </div>
        </a>
      ))}
    </div>
  );
}
