import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Lukas Labs ListingGuard" entry.
 */
export const entry = {
  name: "Lukas Labs ListingGuard",
  url: "https://lukaslabs.top/playground?tab=listing",
  description: "Checks Amazon titles, bullets, and descriptions against EPA FIFRA, FDA/DSHEA, FTC Made-in-USA, Prop 65, and 249-byte UTF-8 backend search term limits with safe rewrites. Browser sandbox runs locally for free; Apify MCP actor is pay-per-event.",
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
