import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "NeoUGC Free UGC & Video Ad Tools" entry.
 */
export const entry = {
  name: "NeoUGC Free UGC & Video Ad Tools",
  url: "https://neougc.com/tools",
  description:
    "Free no-login browser utilities for e-commerce brands running short-form video ads: UGC ad cost calculator, 9:16 safe-zone overlay checker, spoken script duration estimator, text-to-SRT subtitle converter, and AI disclosure policy checker, plus an MIT offline Python CLI.",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/neougc/agent-skills",
    },
  ],
} satisfies EntryOptions;
