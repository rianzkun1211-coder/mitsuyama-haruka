import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ShrineBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode;
  fullPage?: boolean;
}

function PawPrint({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
      <ellipse cx="50" cy="66" rx="25" ry="20" />
      <ellipse cx="20" cy="43" rx="10" ry="14" />
      <ellipse cx="40" cy="29" rx="10" ry="15" />
      <ellipse cx="61" cy="29" rx="10" ry="15" />
      <ellipse cx="80" cy="44" rx="10" ry="14" />
    </svg>
  );
}

// Nekomata shrine hideout: Haruka's lavender, lilac, peach, and cream palette
// becomes paper, moonlight, paw prints, and a quiet indigo gate. Dark mode
// keeps the same place after nightfall rather than switching to another motif.
export function ShrineBackground({
  className,
  children,
  fullPage = false,
  ...props
}: ShrineBackgroundProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center text-foreground transition-colors",
        fullPage ? "min-h-screen justify-start bg-transparent" : "bg-[#F6EDE6] dark:bg-[#14112A]",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "pointer-events-none overflow-hidden",
          fullPage ? "fixed inset-0 z-0" : "absolute inset-0"
        )}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(52rem_34rem_at_86%_4%,rgba(249,211,200,0.72),transparent_64%),radial-gradient(46rem_34rem_at_4%_18%,rgba(167,164,252,0.34),transparent_66%),linear-gradient(180deg,#FBF4EA_0%,#F6EDE6_54%,#EFE0DC_100%)] dark:bg-[radial-gradient(52rem_34rem_at_86%_4%,rgba(249,211,200,0.16),transparent_64%),radial-gradient(46rem_34rem_at_4%_18%,rgba(167,164,252,0.2),transparent_66%),linear-gradient(180deg,#14112A_0%,#1D1633_54%,#2A1924_100%)]" />
        <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(36,23,61,0.28)_1px,transparent_1.4px)] [background-size:18px_18px] dark:opacity-35 dark:[background-image:radial-gradient(rgba(246,237,230,0.32)_1px,transparent_1.4px)]" />

        <div className="absolute right-[7%] top-16 h-24 w-24 animate-shrine-float rounded-full bg-[#F9D3C8]/80 shadow-[0_0_70px_rgba(249,211,200,0.55)] dark:bg-[#F9D3C8]/90 dark:shadow-[0_0_80px_rgba(249,211,200,0.28)] sm:right-[12%]" />

        <div className="absolute -right-24 top-36 h-[34rem] w-[22rem] opacity-45 sm:right-[3%] sm:opacity-70 lg:right-[7%]">
          <div className="absolute left-1/2 top-0 h-4 w-[24rem] -translate-x-1/2 -rotate-2 rounded-full bg-[#24173D] dark:bg-[#0D0A1E]" />
          <div className="absolute inset-x-8 top-8 bottom-0 rounded-t-[11rem] border-[14px] border-b-0 border-[#24173D] shadow-[inset_0_0_0_5px_rgba(249,211,200,0.5)] dark:border-[#0D0A1E]" />
          <div className="absolute inset-x-20 top-24 bottom-0 rounded-t-[8rem] border border-dashed border-[#A7A4FC]/45 dark:border-[#E8C7FE]/25" />
        </div>

        <div className="absolute left-[6%] top-0 hidden origin-top animate-shrine-sway flex-col items-center md:flex">
          <span className="h-28 w-px bg-[#24173D]/35 dark:bg-[#E8C7FE]/35" />
          <span className="flex h-11 w-8 items-center justify-center rounded-b-full rounded-t-md border border-[#24173D]/25 bg-[#F9D3C8]/85 text-[10px] font-bold text-[#24173D] shadow-sm dark:border-[#F9D3C8]/30">
            MH
          </span>
          <span className="mt-1 h-3 w-3 rounded-full bg-[#A7A4FC] shadow-[0_0_16px_rgba(167,164,252,0.75)]" />
        </div>
        <div className="absolute right-[24%] top-0 hidden origin-top animate-shrine-sway flex-col items-center [animation-delay:-2.4s] lg:flex">
          <span className="h-20 w-px bg-[#24173D]/30 dark:bg-[#E8C7FE]/30" />
          <span className="h-4 w-4 rounded-full border border-[#24173D]/25 bg-[#E8C7FE]/90 shadow-[0_0_18px_rgba(232,199,254,0.65)] dark:border-[#E8C7FE]/40" />
        </div>

        <PawPrint className="absolute bottom-[18%] right-[16%] hidden w-16 rotate-[18deg] animate-shrine-float text-[#7A68C9]/35 [animation-delay:-1.8s] dark:text-[#F9D3C8]/25 md:block" />
        <PawPrint className="absolute bottom-[9%] right-[26%] hidden w-10 rotate-[32deg] text-[#7A68C9]/25 dark:text-[#F9D3C8]/20 md:block" />
        <PawPrint className="absolute left-[4%] top-[42%] w-12 -rotate-[18deg] text-[#7A68C9]/20 dark:text-[#E8C7FE]/20" />

        <div className="absolute inset-0 opacity-55 [background-image:radial-gradient(circle,rgba(36,23,61,0.72)_1px,transparent_1.6px)] [background-position:24px_36px] [background-size:118px_96px] dark:opacity-70 dark:[background-image:radial-gradient(circle,rgba(246,237,230,0.9)_1px,transparent_1.6px)]" />

        <div className="absolute -bottom-40 -left-32 h-72 w-[58rem] rounded-[50%] bg-[#A7A4FC]/18 blur-sm dark:bg-[#24173D]/70" />
        <div className="absolute -bottom-48 right-[-12rem] h-80 w-[62rem] rounded-[50%] bg-[#F9D3C8]/28 blur-sm dark:bg-[#2A1924]/80" />
      </div>

      {fullPage ? (
        <div className="relative z-10 flex w-full flex-1 flex-col">{children}</div>
      ) : (
        children
      )}
    </div>
  );
}
