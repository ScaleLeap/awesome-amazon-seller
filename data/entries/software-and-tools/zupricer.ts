import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Zupricer" entry.
 */
export const entry = {
  name: "Zupricer",
  url: "https://zupricer.com/",
  description: "Amazon repricer that changes prices through the SP-API when offers change, with rules for the Buy Box owner, fulfillment method and seller rating, and minimum and maximum prices. 14-day free trial.",
} satisfies EntryOptions;
