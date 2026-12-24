import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "LabelPDF" entry.
 */
export const entry = {
  name: "LabelPDF",
  url: "https://labelpdf.app/",
  description:
    "Creates 1:1 millimeter-accurate vector PDF labels for Amazon FNSKU, 4x6 thermal shipping labels, Avery-compatible sheets, and CSV/Excel batch mailers locally in the browser. Free, no signup.",
} satisfies EntryOptions;
