import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "DutyStack" entry.
 */
export const entry = {
  name: "DutyStack",
  url: "https://dutystack.pages.dev/",
  description: "Free browser calculator for the all-in landed cost of a US import — MFN and Section 301 duty, MPF, HMF, AD/CVD deposits and the end of the $800 de minimis — and the Amazon FBA list price that holds the margin you set. Ships as an MIT-licensed Python CLI too; Pro is $12 a month.",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/gjsdly1-star/us-import-landed-cost-calculator",
    },
  ],
} satisfies EntryOptions;
