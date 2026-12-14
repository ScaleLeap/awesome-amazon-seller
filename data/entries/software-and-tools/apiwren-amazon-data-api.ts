import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Apiwren Amazon Data API" entry.
 */
export const entry = {
  name: "Apiwren Amazon Data API",
  url: "https://rapidapi.com/apiwren-apiwren-default/api/amazon-data-api-search-product-reviews-best-sellers",
  description: "REST API that returns Amazon search results, product details, the offers of each seller, reviews and best sellers for 23 marketplaces as JSON. Free plan on RapidAPI.",
} satisfies EntryOptions;
