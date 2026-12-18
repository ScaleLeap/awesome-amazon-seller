import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Vibe Seller" entry.
 */
export const entry = {
  name: "Vibe Seller",
  url: "https://docs.vibe-sellers.com/en/",
  description: "Self-hosted AI agents that work in each store's own browser (Chrome, or an anti-detect browser such as AdsPower) to tune ads, check listings, export reports and check inventory on Amazon. Works with any LLM provider; AGPL-3.0.",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/zpoint/vibe-seller",
    },
  ],
} satisfies EntryOptions;
