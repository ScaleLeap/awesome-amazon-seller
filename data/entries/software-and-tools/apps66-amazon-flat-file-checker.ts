import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Apps66 Amazon Flat File Checker" entry.
 */
export const entry = {
  name: "Apps66 Amazon Flat File Checker",
  url: "https://apps66.com/amazon-flat-file-checker",
  description: "Checks Seller Central flat files (XLSX, XLSM, TSV and CSV) in the browser before upload. Finds bad UPC and EAN check digits, zeros that Excel removed and broken variation links. Free up to 25 rows.",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/PeakProductivity/amazon-flat-file-preflight-core",
    },
  ],
} satisfies EntryOptions;
