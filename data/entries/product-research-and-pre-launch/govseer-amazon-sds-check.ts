import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Govseer Amazon SDS check" entry.
 */
export const entry = {
  name: "Govseer Amazon SDS check",
  url: "https://govseer.com/tools/amazon-sds-check",
  description: "Free check of a safety data sheet against the hazmat document rules of Amazon, and of a listing for pesticide claims.",
} satisfies EntryOptions;
