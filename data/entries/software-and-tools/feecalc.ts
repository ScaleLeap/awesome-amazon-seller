import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "FeeCalc" entry.
 */
export const entry = {
  name: "FeeCalc",
  url: "https://feecalculator.github.io/fee-calculator/",
  description:
    "Free Amazon FBA fee and profit calculator that also compares eBay and Etsy fees, with rates checked against official marketplace pages. No signup.",
} satisfies EntryOptions;
