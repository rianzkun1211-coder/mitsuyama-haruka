"use client";

import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
  fullPage?: boolean;
}

// Light mode layers #A7A4FC, #F9D3C8, #F6EDE6, #E8C7FE, and #A673FC over a warm pastel canvas; dark mode renders the same five-stop ribbons over a deep plum-rosewood twilight base.
export function AuroraBackground({
  className,
  children,
  showRadialGradient = true,
  fullPage = false,
  ...props
}: AuroraBackgroundProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center text-foreground transition-colors",
        fullPage
          ? "min-h-screen justify-start bg-transparent"
          : "bg-[radial-gradient(120%_95%_at_12%_10%,rgba(167,164,252,0.34),transparent_58%),radial-gradient(115%_90%_at_88%_24%,rgba(249,211,200,0.44),transparent_60%),linear-gradient(180deg,#f6ede6_0%,#f6ede6_100%)] dark:bg-[linear-gradient(160deg,#14112A_0%,#2A1924_52%,#14112A_100%)]",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "pointer-events-none overflow-hidden",
          fullPage
            ? "fixed inset-0 z-0 [background-image:var(--aurora-light-canvas)] dark:[background-image:linear-gradient(145deg,#14112A_0%,#1d1633_48%,#2A1924_100%)]"
            : "absolute inset-0"
        )}
        aria-hidden="true"
      >
        <div
          className={cn(
            `aurora-layer
            [--dark-aurora:repeating-linear-gradient(100deg,rgba(167,164,252,0.28)_10%,rgba(249,211,200,0.2)_16%,rgba(246,237,230,0.16)_22%,rgba(232,199,254,0.22)_28%,rgba(166,115,252,0.3)_34%,rgba(167,164,252,0.28)_40%)]
            [--dark-base:repeating-linear-gradient(100deg,#14112A_0%,#14112A_7%,transparent_10%,transparent_13%,#2A1924_17%)]
            [background-image:var(--light-base),var(--soft-aurora)]
            dark:[background-image:var(--dark-base),var(--dark-aurora)]
            [background-size:260%,_190%]
            [background-position:50%_50%,50%_50%]
            filter blur-[22px]
            after:content-[""] after:absolute after:inset-0
            after:[background-image:var(--light-base),var(--soft-aurora)]
            after:dark:[background-image:var(--dark-base),var(--dark-aurora)]
            after:[background-size:190%,_100%]
            after:animate-aurora after:[background-attachment:fixed]
            after:mix-blend-normal after:opacity-75 dark:after:mix-blend-soft-light dark:after:opacity-100
            absolute -inset-[10px] opacity-90 dark:opacity-90 will-change-transform`,
            showRadialGradient &&
              (fullPage
                ? "[mask-image:radial-gradient(ellipse_115%_95%_at_50%_45%,black_58%,transparent_100%)] dark:[mask-image:radial-gradient(ellipse_110%_90%_at_55%_35%,black_42%,transparent_92%)]"
                : "[mask-image:radial-gradient(ellipse_at_60%_22%,black_18%,transparent_76%)]")
          )}
        />
      </div>
      {fullPage ? (
        <div className="relative z-10 flex w-full flex-1 flex-col">
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
