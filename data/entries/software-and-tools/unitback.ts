import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Unitback" entry.
 */
export const entry = {
  name: "Unitback",
  url: "https://unitback.com/",
  description:
    "Reconciles exported Amazon FBA inventory ledgers against recorded reimbursements and SKU unit costs locally in the browser without Seller Central credentials, flags filing deadlines, and drafts factual support review notes.",
} satisfies EntryOptions;
