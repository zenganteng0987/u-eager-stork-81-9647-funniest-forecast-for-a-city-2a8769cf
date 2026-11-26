import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Forecast for Drizzlewick: light rain, 12°C, with a 90% chance of rain falling upward today. Umbrellas not advised.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
