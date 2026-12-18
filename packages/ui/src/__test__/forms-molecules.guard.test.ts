import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const formsRoot = path.resolve(
  __dirname,
  "../components/shared/molecules/forms",
);

/** Living forms molecules — must not include Catalog* / IconFacet. */
const LIVING_FORMS = [
  "FilterChip",
  "FilterMenu",
  "SearchField",
  "Select",
] as const;

const TSX_PURITY_BASELINE = new Set<string>([]);
const MISSING_STYLES_BASELINE = new Set<string>([]);

function relForm(file: string): string {
  return path.relative(formsRoot, file).replace(/\\/g, "/");
}

function listFormDirs(): string[] {
  if (!fs.existsSync(formsRoot)) return [];
  return fs
    .readdirSync(formsRoot, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();
}

function listLivingDirs(): string[] {
  return listFormDirs().filter((name) =>
    LIVING_FORMS.includes(name as (typeof LIVING_FORMS)[number]),
  );
}

function tsxPurityOffenses(text: string): string[] {
  const offenses: string[] = [];
  if (/^export type\s/m.test(text) || /^export type \{/m.test(text)) {
    offenses.push("export type in .tsx (move to Name.type.ts)");
  }

  const lines = text.split(/\r?\n/);
  let sawComponentExport = false;
  const helperFns: string[] = [];
  const moduleConsts: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (
      !trimmed ||
      trimmed.startsWith("//") ||
      trimmed.startsWith("*") ||
      trimmed.startsWith("/*")
    ) {
      continue;
    }
    if (
      /^export\s+(async\s+)?function\s+\w+/.test(trimmed) ||
      /^export\s+const\s+\w+\s*=\s*forwardRef/.test(trimmed)
    ) {
      sawComponentExport = true;
      continue;
    }
    if (/^(export\s+)?function\s+\w+/.test(trimmed)) {
      helperFns.push(trimmed.slice(0, 60));
    }
    if (
      !sawComponentExport &&
      /^const\s+[A-Z0-9_]+\s*=/.test(trimmed) &&
      !/^const\s+\w+\s*=\s*forwardRef/.test(trimmed)
    ) {
      moduleConsts.push(trimmed.slice(0, 60));
    }
  }

  if (helperFns.length) {
    offenses.push(`helper/subcomponent function(s): ${helperFns.join("; ")}`);
  }
  if (moduleConsts.length) {
    offenses.push(`module const(s): ${moduleConsts.join("; ")}`);
  }

  const exportFns = text.match(/^export\s+(async\s+)?function\s+\w+/gm) ?? [];
  const exportForward =
    text.match(/^export\s+const\s+\w+\s*=\s*forwardRef/gm) ?? [];
  if (exportFns.length + exportForward.length > 1) {
    offenses.push(
      `multiple React exports (${exportFns.length + exportForward.length})`,
    );
  }

  return offenses;
}

describe("shared forms molecules guardrails", () => {
  it("living set is FilterChip + FilterMenu + SearchField + Select", () => {
    expect(listFormDirs()).toEqual([...LIVING_FORMS].sort());
  });

  it("Open target: each living form has Name.styles.ts", () => {
    const missing: string[] = [];
    for (const name of listLivingDirs()) {
      const styles = path.join(formsRoot, name, `${name}.styles.ts`);
      if (!fs.existsSync(styles) && !MISSING_STYLES_BASELINE.has(name)) {
        missing.push(name);
      }
    }
    expect(missing).toEqual([]);
  });

  it("enforces .tsx purity (one React export; no helpers/consts)", () => {
    const offenders: string[] = [];
    for (const name of listLivingDirs()) {
      const file = path.join(formsRoot, name, `${name}.tsx`);
      if (!fs.existsSync(file)) {
        offenders.push(`${name}: missing ${name}.tsx`);
        continue;
      }
      const r = relForm(file);
      const text = fs.readFileSync(file, "utf8");
      const issues = tsxPurityOffenses(text);
      if (issues.length && !TSX_PURITY_BASELINE.has(r)) {
        offenders.push(`${r}: ${issues.join(" | ")}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it("forbids resurrected Catalog*/IconFacet folders", () => {
    const banned = [
      "CatalogSortMenu",
      "CatalogViewMenu",
      "CatalogFilterShell",
      "IconFacetMenu",
    ];
    const found = listFormDirs().filter((d) => banned.includes(d));
    expect(found).toEqual([]);
  });
});
