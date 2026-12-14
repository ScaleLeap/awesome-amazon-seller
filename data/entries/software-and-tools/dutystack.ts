import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "DutyStack" entry.
 */
export const entry = {
  name: "DutyStack",
  url: "https://dutystack.pages.dev/",
  description: "Free browser calculator for the landed cost of a US import: MFN and Section 301 duty, MPF, HMF and AD/CVD deposits. Shows the Amazon FBA price that keeps your margin. Also an MIT-licensed Python CLI.",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/gjsdly1-star/us-import-landed-cost-calculator",
    },
  ],
} satisfies EntryOptions;
