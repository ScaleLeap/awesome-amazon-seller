import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Aurelix Amazon Best Sellers" entry.
 */
export const entry = {
  name: "Aurelix Amazon Best Sellers",
  url: "https://apify.com/aurelix/amazon-best-sellers",
  description: "Exports the Best Sellers and New Releases top 100 of any category on 10 Amazon marketplaces: rank, ASIN, title, price, rating and review count, with the rank change and new entries since the last run. Runs on Apify, pay per result.",
} satisfies EntryOptions;
