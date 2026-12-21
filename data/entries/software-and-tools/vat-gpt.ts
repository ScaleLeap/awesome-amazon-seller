import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "VAT GPT" entry.
 */
export const entry = {
  name: "VAT GPT",
  url: "https://vatgpt.de/en",
  description: "Imports Amazon and eBay transaction reports and calculates the German VAT return and the EU OSS return. The paid plan files them through ELSTER and the BZSt. Free plan.",
} satisfies EntryOptions;
