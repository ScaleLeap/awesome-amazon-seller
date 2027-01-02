import type { EntryOptions } from "../../../projenrc/entry.ts";

/**
 * The "Pilot by Braike" entry.
 */
export const entry = {
  name: "Pilot by Braike",
  url: "https://pilot.braike.com/en/pilot-mcp",
  description: "Hosted MCP server that lets AI assistants such as Claude, ChatGPT and Cursor read Amazon Ads campaigns and reports next to Google Ads and Meta Ads. Free read-only plan for one ad account; the paid plan can also create, edit and pause campaigns.",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/BRAIKERS/pilot-mcp",
    },
  ],
} satisfies EntryOptions;
