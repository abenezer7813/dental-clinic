// After the build, mark the Amharic HTML files as Amharic for browsers and search engines.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

for (const file of readdirSync("out/am", { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const path = join("out/am", file);
  writeFileSync(path, readFileSync(path, "utf8").replace('<html lang="en"', '<html lang="am"'));
}
