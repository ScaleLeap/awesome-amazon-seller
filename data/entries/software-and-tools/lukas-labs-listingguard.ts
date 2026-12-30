import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Lukas Labs ListingGuard" entry.
 */
export const entry = {
  name: "Lukas Labs ListingGuard",
  url: "https://lukaslabs.top/playground?tab=listing",
  description: "Checks Amazon titles, bullets and descriptions for words that can get a listing suppressed (EPA pesticide, FDA, FTC Made in USA, Prop 65) and for the 249-byte limit of backend search terms. Suggests safe rewrites. Free in the browser.",
  links: [
    {
      label: "Apify Actor",
      url: "https://apify.com/lukaslabs/ecommerce-listing-compliance-auditor",
    },
    {
      label: "GitHub MCP",
      url: "https://github.com/oneguo-boop/lukaslabs-ecommerce-mcp",
    },
  ],
} satisfies EntryOptions;
