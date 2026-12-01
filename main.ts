import { mkdirSync, writeFileSync } from "node:fs";

const lastWords =
  "You spent 99% of my life watching strangers clean carpets. Tell the charger I forgive you. Goodnight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lastWords, "utf8");
