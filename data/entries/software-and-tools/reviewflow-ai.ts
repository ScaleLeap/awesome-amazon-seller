import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "ReviewFlow AI" entry.
 */
export const entry = {
  name: "ReviewFlow AI",
  url: "https://revanaly.com",
  description: "Groups exported Amazon reviews by complaint, ranks the complaints by the number of buyers affected, and gives a list of listing, product and after-sales fixes. 3 free analyses a month.",
} satisfies EntryOptions;
