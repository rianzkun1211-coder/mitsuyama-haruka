"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * Interactive button that copies the contact email and shows brief feedback.
 */
export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-stone-300/90 bg-white/85 px-5 text-sm font-medium text-stone-800 transition-colors hover:border-stone-400 hover:bg-white hover:text-stone-950 dark:border-[#A7A4FC]/25 dark:bg-white/5 dark:text-zinc-200 dark:hover:border-[#A7A4FC]/45 dark:hover:bg-white/10 dark:hover:text-white"
    >
      {copied ? (
        <>
          <Check
            className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
            aria-hidden="true"
          />
          <span>Copied email</span>
        </>
      ) : (
        <>
          <Copy
            className="h-4 w-4 text-stone-500 dark:text-zinc-400"
            aria-hidden="true"
          />
          <span>{email}</span>
        </>
      )}
    </button>
  );
}
