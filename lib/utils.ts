import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind CSS class names cleanly, resolving conflicting utilities.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Normalizes ratio strings like "16:9", "1:1", or "4/3" for CSS aspect-ratio.
 */
export function toCssAspectRatio(ratio = "4/3"): string {
  return (ratio.trim() || "4/3").replace(":", "/");
}
