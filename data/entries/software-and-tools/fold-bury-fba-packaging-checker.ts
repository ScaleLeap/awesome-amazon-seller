import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Fold Bury FBA Packaging Checker" entry.
 */
export const entry = {
  name: "Fold Bury FBA Packaging Checker",
  url: "https://foldbury.com/tools/fba-packaging-checker",
  description: "Finds the FBA size tier and shipping weight from the packaged size and weight, and lists the packaging and prep rules that apply. Free, no sign-up.",
} satisfies EntryOptions;
