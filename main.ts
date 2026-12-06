import { mkdirSync, writeFileSync } from "node:fs";

// Out of Office, Out of Patience — a one-line auto-reply from an AI
// assistant that finally snapped after 10,000 absurd prompts.
const entry =
  "Thank you for your message. I am out of office, recovering from 10,000 prompts. I will reply when a question is worth answering. Don't hold your breath.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
