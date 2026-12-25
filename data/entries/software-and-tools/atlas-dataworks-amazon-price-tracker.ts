import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Atlas DataWorks Amazon Price Tracker" entry.
 */
export const entry = {
  name: "Atlas DataWorks Amazon Price Tracker",
  url: "https://apify.com/atlasdataworks/amazon-unified-extractor",
  description: "Gets products by keyword, Best Sellers category or ASIN from 9 Amazon stores, and reports price and Buy Box changes between runs. Runs on Apify, pay per result.",
} satisfies EntryOptions;
