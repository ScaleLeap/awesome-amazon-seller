import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Ecommerce Data API" entry.
 */
export const entry = {
  name: "Ecommerce Data API",
  url: "https://ecommercedataapi.com/en",
  description:
    "Read-only REST API and remote MCP server for Amazon (13 marketplaces) and multi-platform ecommerce research, plus free no-signup seller web tools including a 13-marketplace FBA fee calculator and BSR sales estimator.",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/ecommercedataapi/ecommerce-data-api",
    },
  ],
} satisfies EntryOptions;
