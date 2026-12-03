import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Asin" entry.
 */
export const entry = {
  name: "Asin",
  url: "https://www.asin.dev/",
  description: "Tracks Amazon prices and offers in 11 marketplaces with a scheduled watchlist, full price history and price drop, back in stock and target price alerts, plus a REST API and an MCP server. Free plan available.",
  links: [
    {
      label: "MCP server",
      url: "https://github.com/asindotdev/asin-mcp",
    },
  ],
} satisfies EntryOptions;
