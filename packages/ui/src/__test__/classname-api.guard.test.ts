import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcRoot = path.resolve(__dirname, "../");
const componentsRoot = path.join(srcRoot, "components");

/**
 * Baseline allowlist: may shrink, must not grow.
 * Generated from packages/ui debt at ban-public-classname kickoff.
 */
const TW_OUTSIDE_ATOMS_BASELINE = new Set([
  "generic/molecules/media/ZoomableImage/ZoomableImage.tsx",
]);

const CLASSNAME_PROP_BASELINE = new Set([
  "types/slots.ts",
  /** Atom composition channel (Button/IconButton → ButtonBase; Text → Anchor). */
  "generic/atoms/actions/Anchor/Anchor.type.ts",
  "generic/atoms/actions/ButtonBase/ButtonBase.type.ts",
]);

const CLASSNAME_HELPER_BASELINE = new Set<string>([]);

function walk(
  dir: string,
  filter: (name: string) => boolean,
  out: string[] = [],
): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === "__stories__") continue;
      walk(full, filter, out);
    } else if (filter(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function relComp(file: string): string {
  return path.relative(componentsRoot, file).replace(/\\/g, "/");
}

function isProductTs(name: string): boolean {
  return (
    /\.(tsx|ts)$/.test(name) &&
    !name.includes(".stories.") &&
    !name.includes(".test.")
  );
}

function hasTwOutsideAtoms(text: string): boolean {
  return (
    /from ["'][^"']*utils\/cn/.test(text) ||
    /\bcn\(/.test(text) ||
    /className=\{?["'`]/.test(text) ||
    /className:\s*["'`]/.test(text)
  );
}

describe("classname / Tailwind API guardrails", () => {
  it("does not expand Tailwind/cn/class strings outside generic/atoms", () => {
    const files = walk(path.join(componentsRoot, "generic"), isProductTs).filter(
      (f) => {
        const r = relComp(f);
        return (
          r.startsWith("generic/molecules/") ||
          r.startsWith("generic/organisms/")
        );
      },
    );
    const offenders: string[] = [];
    for (const file of files) {
      const r = relComp(file);
      const text = fs.readFileSync(file, "utf8");
      if (hasTwOutsideAtoms(text) && !TW_OUTSIDE_ATOMS_BASELINE.has(r)) {
        offenders.push(r);
      }
    }
    expect(offenders, offenders.join("\n")).toEqual([]);
  });

  it("does not expand className?: on OwnProps / shared types beyond baseline", () => {
    const offenders: string[] = [];
    for (const file of walk(componentsRoot, (n) => n.endsWith(".type.ts"))) {
      const text = fs.readFileSync(file, "utf8");
      const r = relComp(file);
      if (/\bclassName\?:/.test(text) && !CLASSNAME_PROP_BASELINE.has(r)) {
        offenders.push(r);
      }
    }
    for (const name of ["control.ts", "typography.ts", "slots.ts"] as const) {
      const file = path.join(srcRoot, "types", name);
      if (!fs.existsSync(file)) continue;
      const text = fs.readFileSync(file, "utf8");
      const r = `types/${name}`;
      if (/\bclassName\?:/.test(text) && !CLASSNAME_PROP_BASELINE.has(r)) {
        offenders.push(r);
      }
    }
    expect(offenders, offenders.join("\n")).toEqual([]);
  });

  it("does not expand exported *ClassName helpers beyond baseline", () => {
    const files = walk(
      componentsRoot,
      (n) => n.endsWith(".styles.ts") || n.endsWith(".variants.ts"),
    );
    const offenders: string[] = [];
    for (const file of files) {
      const r = relComp(file);
      // MenuPanel surface string is an atom impl detail — allow until absorbed.
      if (r.startsWith("generic/atoms/")) continue;
      const text = fs.readFileSync(file, "utf8");
      if (
        /export (?:const|function) \w*ClassName\b/.test(text) ||
        /export (?:const|function) \w+Class\b/.test(text)
      ) {
        if (!CLASSNAME_HELPER_BASELINE.has(r)) offenders.push(r);
      }
    }
    expect(offenders, offenders.join("\n")).toEqual([]);
  });

  it("moto125 type.ts does not declare className?: (sealed)", () => {
    const motoTypes = walk(
      path.join(componentsRoot, "moto125"),
      (n) => n.endsWith(".type.ts"),
    );
    const offenders: string[] = [];
    for (const file of motoTypes) {
      const r = relComp(file);
      const text = fs.readFileSync(file, "utf8");
      if (/\bclassName\?:/.test(text) && !CLASSNAME_PROP_BASELINE.has(r)) {
        offenders.push(r);
      }
    }
    expect(offenders, offenders.join("\n")).toEqual([]);
  });
});
