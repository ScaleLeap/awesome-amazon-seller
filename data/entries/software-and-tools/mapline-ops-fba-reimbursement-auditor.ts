import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Mapline Ops FBA Reimbursement Auditor" entry.
 */
export const entry = {
  name: "Mapline Ops FBA Reimbursement Auditor",
  url: "https://maplineops-fba-auditor.pages.dev/",
  description: "Free browser tool that reads Seller Central Inventory Ledger, Customer Returns, Reimbursements and inbound shipment CSV or TSV exports, nets lost and damaged units against found units and reimbursements, flags returns and inbound shortages, and shows claim-by dates. No SP-API connection or login.",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/bkeiffer/fba-reimbursement-auditor",
    },
  ],
} satisfies EntryOptions;
