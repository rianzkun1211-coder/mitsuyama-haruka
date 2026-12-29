import React from "react";
import { cn } from "@/lib/utils";

/**
 * Aceternity-style Bento Grid container for calm, structured content blocks.
 */
export function BentoGrid({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-5xl grid-cols-1 gap-4 md:auto-rows-[minmax(14rem,auto)] md:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * Individual card inside a BentoGrid with soft translucent surface and subtle hover shift.
 */
export function BentoGridItem({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "group/bento flex flex-col justify-between space-y-4 rounded-3xl border border-stone-200/80 bg-white/80 p-6 shadow-[0_2px_16px_-6px_rgba(28,25,23,0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-stone-300/90 hover:shadow-[0_12px_30px_-12px_rgba(28,25,23,0.1)] dark:border-[#A7A4FC]/20 dark:bg-[#14112A]/70 dark:shadow-none dark:hover:border-[#A7A4FC]/35",
        className
      )}
    >
      {header && <div className="w-full">{header}</div>}
      <div className="transition-transform duration-300 group-hover/bento:translate-x-0.5">
        <div className="mb-2 flex items-center gap-2 text-stone-600 dark:text-zinc-300">
          {icon}
          <h3 className="text-base font-semibold tracking-tight text-stone-900 dark:text-zinc-100">
            {title}
          </h3>
        </div>
        <div className="text-sm leading-relaxed text-stone-700 dark:text-zinc-200">
          {description}
        </div>
      </div>
    </div>
  );
}
