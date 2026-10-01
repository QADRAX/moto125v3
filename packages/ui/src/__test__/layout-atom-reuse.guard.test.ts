import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const componentsRoot = path.resolve(__dirname, "../components");

const FLEX_SX_RE =
  /(?:display:\s*["']flex["']|flexDirection:\s*["']|alignItems:\s*["']|justifyContent:\s*["'])/;

const TYPO_SX_KEY_RE =
  /(?:fontSize:|fontWeight:|font:|leading:|tracking:|textTransform:)/;

/** Layout atoms allowed to use sx internally (Show → Box visibility, etc.). */
const SX_TYPO_ALLOW_DIRS = new Set([
  path.normalize("generic/atoms/layout/Box"),
  path.normalize("generic/atoms/layout/Stack"),
  path.normalize("generic/atoms/layout/List"),
  path.normalize("generic/atoms/layout/ListItem"),
  path.normalize("generic/atoms/layout/Show"),
  path.normalize("generic/atoms/layout/Relative"),
  path.normalize("generic/atoms/layout/MediaThumb"),
  path.normalize("generic/atoms/layout/Figure"),
  path.normalize("generic/atoms/layout/Container"),
  path.normalize("generic/atoms/navigation/MenuButton"),
  path.normalize("generic/atoms/navigation/MenuItemText"),
  path.normalize("generic/molecules/content/DefaultMarkdownComponents"),
]);

function walkFiles(
  dir: string,
  filter: (name: string) => boolean,
  out: string[] = [],
): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === "__stories__")
        continue;
      walkFiles(full, filter, out);
    } else if (filter(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function walkTsx(dir: string, out: string[] = []): string[] {
  return walkFiles(
    dir,
    (name) =>
      name.endsWith(".tsx") &&
      !name.includes(".stories.") &&
      !name.includes(".test."),
    out,
  );
}

describe("layout atom reuse guardrails", () => {
  it("moto125 has no *.styles.ts files", () => {
    const motoRoot = path.join(componentsRoot, "moto125");
    const offenders: string[] = [];
    function walk(dir: string) {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith(".styles.ts")) offenders.push(full);
      }
    }
    walk(motoRoot);
    expect(offenders, offenders.join("\n")).toEqual([]);
  });

  it("moto125 does not use SlotableComponentProps / useSlots", () => {
    const motoRoot = path.join(componentsRoot, "moto125");
    const offenders: string[] = [];
    function walk(dir: string) {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(ts|tsx)$/.test(entry.name)) {
          const text = fs.readFileSync(full, "utf8");
          if (
            text.includes("SlotableComponentProps") ||
            text.includes("useSlots(") ||
            /from ["'].*\.styles\.js["']/.test(text)
          ) {
            offenders.push(path.relative(componentsRoot, full));
          }
        }
      }
    }
    walk(motoRoot);
    expect(offenders, offenders.join("\n")).toEqual([]);
  });

  it("moto125 type.ts files do not declare sx?: on OwnProps", () => {
    const motoRoot = path.join(componentsRoot, "moto125");
    const typeFiles = walkFiles(motoRoot, (n) => n.endsWith(".type.ts"));
    const offenders: string[] = [];
    for (const file of typeFiles) {
      const text = fs.readFileSync(file, "utf8");
      if (/\bsx\?:\s*Sx/.test(text)) {
        offenders.push(path.relative(componentsRoot, file).replace(/\\/g, "/"));
      }
    }
    expect(offenders, offenders.join("\n")).toEqual([]);
  });

  it("moto125 tsx (excl. stories/tests) does not use sx=", () => {
    const motoRoot = path.join(componentsRoot, "moto125");
    const files = walkTsx(motoRoot);
    const offenders: string[] = [];
    for (const file of files) {
      const text = fs.readFileSync(file, "utf8");
      if (/\bsx=\{/.test(text)) {
        offenders.push(path.relative(componentsRoot, file).replace(/\\/g, "/"));
      }
    }
    expect(offenders, offenders.join("\n")).toEqual([]);
  });

  it("product components do not put flex layout in sx (use Stack)", () => {
    const files = walkTsx(componentsRoot);
    const offenders: string[] = [];

    for (const file of files) {
      const rel = path.relative(componentsRoot, file);
      const normalized = path.normalize(path.dirname(rel));
      if (
        normalized.startsWith(path.normalize("generic/atoms/layout/Stack")) ||
        normalized.startsWith(path.normalize("generic/atoms/forms")) ||
        normalized.startsWith(path.normalize("generic/atoms/actions")) ||
        normalized.startsWith(path.normalize("generic/atoms/navigation")) ||
        normalized.startsWith(path.normalize("generic/atoms/surfaces")) ||
        normalized.startsWith(path.normalize("generic/atoms/feedback")) ||
        normalized.startsWith(path.normalize("generic/atoms/media"))
      ) {
        continue;
      }

      const text = fs.readFileSync(file, "utf8");
      if (FLEX_SX_RE.test(text)) {
        offenders.push(rel.replace(/\\/g, "/"));
      }
    }

    expect(offenders, offenders.join("\n")).toEqual([]);
  });

  it("typography keys in sx={{ }} are confined to variants and layout-atom allowlist", () => {
    const files = walkTsx(componentsRoot);
    const offenders: string[] = [];

    for (const file of files) {
      const rel = path.relative(componentsRoot, file).replace(/\\/g, "/");
      if (rel.endsWith(".variants.ts")) continue;

      const normalized = path.normalize(path.dirname(rel));
      if (SX_TYPO_ALLOW_DIRS.has(normalized)) continue;
      if (normalized.includes(path.normalize("generic/atoms/typography")))
        continue;

      const text = fs.readFileSync(file, "utf8");
      if (/\bsx=\{\{[\s\S]*?\}\}/.test(text) && TYPO_SX_KEY_RE.test(text)) {
        if (TYPO_SX_KEY_RE.test(text)) {
          const blocks = text.match(/\bsx=\{\{[\s\S]*?\}\}/g) ?? [];
          for (const block of blocks) {
            if (TYPO_SX_KEY_RE.test(block)) {
              offenders.push(`${rel}: typography in sx block`);
              break;
            }
          }
        }
      }
    }

    expect(offenders, offenders.join("\n")).toEqual([]);
  });

  it("moto125 product tsx/type.ts does not mention className", () => {
    const motoRoot = path.join(componentsRoot, "moto125");
    const tsxFiles = walkTsx(motoRoot);
    const typeFiles = walkFiles(motoRoot, (n) => n.endsWith(".type.ts"));
    const offenders: string[] = [];

    for (const file of [...tsxFiles, ...typeFiles]) {
      const text = fs.readFileSync(file, "utf8");
      if (/\bclassName\b/.test(text)) {
        offenders.push(path.relative(componentsRoot, file).replace(/\\/g, "/"));
      }
    }

    expect(offenders, offenders.join("\n")).toEqual([]);
  });

  it("moto125 product tsx does not import cn from utils", () => {
    const motoRoot = path.join(componentsRoot, "moto125");
    const files = walkTsx(motoRoot);
    const offenders: string[] = [];
    const cnImportRe = /from ["'][^"']*utils\/cn(?:\.js)?["']/;

    for (const file of files) {
      const text = fs.readFileSync(file, "utf8");
      if (/\bimport\b[\s\S]*?\bcn\b/.test(text) && cnImportRe.test(text)) {
        offenders.push(path.relative(componentsRoot, file).replace(/\\/g, "/"));
      }
    }

    expect(offenders, offenders.join("\n")).toEqual([]);
  });

  it("moto125 product tsx does not use native landmark tags", () => {
    const motoRoot = path.join(componentsRoot, "moto125");
    const files = walkTsx(motoRoot);
    const landmarkRe =
      /<(nav|main|aside|section|header|footer|form)\b|component=["'](nav|main|aside|section|header|footer|form)["']/;
    const offenders: string[] = [];

    for (const file of files) {
      const text = fs.readFileSync(file, "utf8");
      if (landmarkRe.test(text)) {
        offenders.push(path.relative(componentsRoot, file).replace(/\\/g, "/"));
      }
    }

    expect(offenders, offenders.join("\n")).toEqual([]);
  });
});
