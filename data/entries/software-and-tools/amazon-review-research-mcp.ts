import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Amazon Review Research MCP" entry.
 */
export const entry = {
  name: "Amazon Review Research MCP",
  url: "https://github.com/siopenany/just-mcps/tree/main/packages/amazon-review-research-mcp",
  description: "Apache-2.0 MCP server that lets AI agents such as Claude and Cursor read Amazon product details by ASIN and sample filtered or top reviews for competitor and voice-of-customer research. Data calls are pay-per-call with an OpenAny key.",
} satisfies EntryOptions;
