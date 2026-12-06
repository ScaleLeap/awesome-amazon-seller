import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Apps66 Amazon Flat File Checker" entry.
 */
export const entry = {
  name: "Apps66 Amazon Flat File Checker",
  url: "https://apps66.com/amazon-flat-file-checker",
  description: "Browser-local preflight validator for Seller Central XLSX, XLSM, TSV, and CSV flat files checking GS1 UPC/EAN digits, Excel stripped zeros, parent-child variation graphs, and Proof-of-Fix diffs. Free up to 25 rows; Pro up to 50,000 rows.",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/PeakProductivity/amazon-flat-file-preflight-core",
    },
  ],
} satisfies EntryOptions;
