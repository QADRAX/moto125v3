import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

/**
 * Prefer a local full snapshot (`fixtures/mirror.json`, gitignored).
 * Fall back to the committed slim `mirror.min.json`.
 */
export function resolveFixturesMirror(packageRoot = path.resolve(here, "..")) {
  const full = path.resolve(packageRoot, "fixtures/mirror.json");
  const min = path.resolve(packageRoot, "fixtures/mirror.min.json");
  return existsSync(full) ? full : min;
}
