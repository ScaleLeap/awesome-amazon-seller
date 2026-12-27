import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Amazon Listing Suppression Guard" entry.
 */
export const entry = {
  name: "Amazon Listing Suppression Guard",
  url: "https://velvetjourneys.github.io/amazon-listing-suppression-guard/",
  description: "Checks main images (pure white background, 85% product fill, zoom size) and the 249-byte limit of backend search terms before upload. Runs in the browser with no upload. Free and MIT-licensed.",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/VelvetJourneys/amazon-listing-suppression-guard",
    },
  ],
} satisfies EntryOptions;
