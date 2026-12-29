"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface DockItem {
  title: string;
  icon: React.ReactNode;
  href: string;
  external?: boolean;
}

/**
 * Aceternity-style Floating Dock with soft frosted glass and spring hover magnification.
 */
export function FloatingDock({
  items,
  desktopClassName,
  mobileClassName,
}: {
  items: DockItem[];
  desktopClassName?: string;
  mobileClassName?: string;
}) {
  return (
    <>
      <FloatingDockDesktop items={items} className={desktopClassName} />
      <FloatingDockMobile items={items} className={mobileClassName} />
    </>
  );
}

function FloatingDockMobile({
  items,
  className,
}: {
  items: DockItem[];
  className?: string;
}) {
  return (
    <nav
      aria-label="Quick navigation"
      className={cn(
        "flex items-center gap-1.5 rounded-full border border-stone-200/80 bg-white/85 px-3 py-2 shadow-lg shadow-stone-900/5 backdrop-blur-md md:hidden dark:border-[#A7A4FC]/20 dark:bg-[#14112A]/85",
        className
      )}
    >
      {items.map((item) => (
        <a
          key={item.title}
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noopener noreferrer" : undefined}
          aria-label={item.title}
          className="flex h-11 w-11 items-center justify-center rounded-full text-stone-700 transition-colors hover:bg-stone-100 hover:text-stone-950 active:scale-95 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <span className="h-4 w-4">{item.icon}</span>
        </a>
      ))}
    </nav>
  );
}

function FloatingDockDesktop({
  items,
  className,
}: {
  items: DockItem[];
  className?: string;
}) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.nav
      aria-label="Quick navigation"
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto hidden h-16 items-end gap-3 rounded-full border border-stone-200/80 bg-white/80 px-4 pb-2.5 shadow-[0_8px_30px_-10px_rgba(28,25,23,0.12)] backdrop-blur-md md:flex dark:border-[#A7A4FC]/20 dark:bg-[#14112A]/80",
        className
      )}
    >
      {items.map((item) => (
        <IconContainer mouseX={mouseX} key={item.title} {...item} />
      ))}
    </motion.nav>
  );
}

function IconContainer({
  mouseX,
  title,
  icon,
  href,
  external,
}: DockItem & { mouseX: MotionValue<number> }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const sizeTransform = useTransform(distance, [-130, 0, 130], [44, 56, 44]);
  const iconSizeTransform = useTransform(distance, [-130, 0, 130], [16, 22, 16]);

  const size = useSpring(sizeTransform, {
    mass: 0.1,
    stiffness: 170,
    damping: 14,
  });
  const iconSize = useSpring(iconSizeTransform, {
    mass: 0.1,
    stiffness: 170,
    damping: 14,
  });

  return (
    <a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={title}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-center justify-center"
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 6, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 2, x: "-50%" }}
            className="pointer-events-none absolute -top-9 left-1/2 whitespace-nowrap rounded-full border border-stone-200/80 bg-white/95 px-2.5 py-0.5 text-[11px] font-medium text-stone-700 shadow-xs dark:border-[#A7A4FC]/25 dark:bg-[#14112A] dark:text-zinc-100"
          >
            {title}
          </motion.span>
        )}
      </AnimatePresence>
      <motion.div
        style={{ width: size, height: size }}
        className="flex items-center justify-center rounded-full border border-stone-200/70 bg-stone-50/90 text-stone-700 transition-colors hover:bg-stone-100 hover:text-stone-950 dark:border-[#A7A4FC]/20 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-white"
      >
        <motion.div
          style={{ width: iconSize, height: iconSize }}
          className="flex items-center justify-center"
        >
          {icon}
        </motion.div>
      </motion.div>
    </a>
  );
}
