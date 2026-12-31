import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Free Etsy Product Photo Checker" entry.
 */
export const entry = {
  name: "Free Etsy Product Photo Checker",
  url: "https://sighthabit.com/tools/etsy-product-photo-checker",
  description: "Compares up to ten product listing photos for brightness, color balance, clipped highlights, crop, and resolution. Runs in the browser without uploading photos.",
} satisfies EntryOptions;
