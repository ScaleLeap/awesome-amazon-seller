import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "ShelfRules" entry.
 */
export const entry = {
  name: "ShelfRules",
  url: "https://shelfrules.com/",
  description: "Checks product photos against the published image rules of Amazon and six other marketplaces, links to the rule that each photo fails, and fixes photos on a white background. The checker is free.",
} satisfies EntryOptions;
