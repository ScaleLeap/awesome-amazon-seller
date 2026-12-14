import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "GreenOnion" entry.
 */
export const entry = {
  name: "GreenOnion",
  url: "https://greenonion.ai/amazon-listing-image-generator",
  description: "AI tool that makes a planned Amazon listing image set from one product photo: main image, infographics, lifestyle, comparison, size and A+ images. Each image can be edited or made again on its own.",
} satisfies EntryOptions;
