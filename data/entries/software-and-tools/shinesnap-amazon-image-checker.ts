import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "ShineSnap Amazon Image Checker" entry.
 */
export const entry = {
  name: "ShineSnap Amazon Image Checker",
  url: "https://shinesnap.com/tools/amazon-image-checker",
  description: "Free browser tool that checks a main image for a pure white background, frame fill, size and file format, and marks the areas that are not pure white. The image stays on the device.",
} satisfies EntryOptions;
