import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Rainsight" entry.
 */
export const entry = {
  name: "Rainsight",
  url: "https://rainsight.io",
  description: "Compares each ASIN against its own sales history each morning, and gives a short list of what changed in sales, conversion, price, Buy Box or stock, with the figures behind each item. 30-day free trial.",
} satisfies EntryOptions;
