import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "cv.cm Background Remover" entry.
 */
export const entry = {
  name: "cv.cm Background Remover",
  url: "https://cv.cm/en/remove-background/",
  description: "Removes the background from product photos in the browser, one at a time or in batches, and fills it with white, another color or transparency. Exports JPG, PNG or WebP, or a ZIP. Photos are not uploaded. Free, with no account.",
} satisfies EntryOptions;
