import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "SinoScout" entry.
 */
export const entry = {
  name: "SinoScout",
  url: "https://www.nexuschinabiz.com/",
  description:
    "Free US-China 2026 HTS tariff stacking calculator, Section 232 exemption checker (9903.82.09 vs 9903.05.90), and 60-SKU landed cost dataset audited against USITC Revision 24. No sign-up; optional paid factory verification.",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/smartimberwolf-coder/us-china-2026-hts-tariff-dataset",
    },
  ],
} satisfies EntryOptions;
