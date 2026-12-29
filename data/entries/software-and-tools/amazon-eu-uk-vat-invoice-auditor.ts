import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Amazon EU/UK VAT Invoice Auditor" entry.
 */
export const entry = {
  name: "Amazon EU/UK VAT Invoice Auditor",
  url: "https://amazon-vat.metamirror.club/",
  description: "Local-only Chrome extension that scans Amazon EU and UK Seller Central order pages, audits VAT invoice PDFs vs Order Summary documents, and exports a deduplicated ZIP archive for accounting. Free for 5 orders/month.",
  links: [
    {
      label: "Chrome Web Store",
      url: "https://chromewebstore.google.com/detail/ligpmhcimochonjakjcbgohdoojckjgg",
    },
  ],
} satisfies EntryOptions;
