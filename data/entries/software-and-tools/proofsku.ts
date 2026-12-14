import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "ProofSKU" entry.
 */
export const entry = {
  name: "ProofSKU",
  url: "https://proofsku.com/tools",
  description: "Free browser tools for UPC, EAN and GTIN codes: check digit calculator, list validator, fix for leading zeros lost in Excel, GTIN to UPC converter and dimensional weight. Nothing leaves the browser.",
} satisfies EntryOptions;
