import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Listimo" entry.
 */
export const entry = {
  name: "Listimo",
  url: "https://listimo.ai/en/",
  description: "Checks Amazon listings (score 0-100), creates new ones from one product photo (copy, images, A+ content, video), fixes seller account errors, shows profit per product and runs Amazon Ads with a PPC autopilot. First check free without signup; pay with credits or a monthly plan.",
} satisfies EntryOptions;
