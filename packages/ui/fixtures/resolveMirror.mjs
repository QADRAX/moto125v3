import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

/**
 * Prefer a local full snapshot (`fixtures/mirror.json`, gitignored).
 * Fall back to the committed invented content in `sampleMirror.ts`.
 */
export function resolveFixturesMirror(packageRoot = path.resolve(here, "..")) {
  const full = path.resolve(packageRoot, "fixtures/mirror.json");
  const sample = path.resolve(packageRoot, "fixtures/sampleMirror.ts");
  return existsSync(full) ? full : sample;
}
