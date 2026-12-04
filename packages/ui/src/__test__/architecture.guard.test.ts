import { describe, expect, it } from "vitest";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ARCHITECTURE_DEBT } from "./architecture.debt.js";
import { loadComponentFiles, RULES, violations } from "./architecture.rules.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const componentsRoot = path.resolve(__dirname, "../components");
const files = loadComponentFiles(componentsRoot);

/**
 * Ratchet: a file may only violate a rule if it is listed in
 * `architecture.debt.ts`. New violations fail; fixed files must be removed
 * from the debt list so it can only shrink.
 */
describe("architecture guard (skill moto125-ui-components R1–R6)", () => {
  for (const rule of RULES) {
    describe(rule.id, () => {
      const actual = violations(files, rule);
      const debt = new Set(ARCHITECTURE_DEBT[rule.id]);

      it("no new violations", () => {
        const added = actual.filter((f) => !debt.has(f));
        expect(
          added,
          `${rule.description}\nArréglalo (no lo añadas a la deuda):\n  ${added.join("\n  ")}`,
        ).toEqual([]);
      });

      it("debt list is up to date (remove fixed files)", () => {
        const current = new Set(actual);
        const fixed = [...debt].filter((f) => !current.has(f));
        expect(
          fixed,
          `Ya no violan ${rule.id}: bórralos de architecture.debt.ts\n  ${fixed.join("\n  ")}`,
        ).toEqual([]);
      });
    });
  }
});
