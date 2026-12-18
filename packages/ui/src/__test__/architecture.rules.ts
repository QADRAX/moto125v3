import fs from "node:fs";
import path from "node:path";

/**
 * Executable version of the layer rules in
 * `.agents/skills/moto125-ui-components/SKILL.md` (R1–R6).
 * Each rule returns the component files (relative to `src/components`,
 * POSIX separators) that violate it.
 */

export type RuleId =
  | "native-html"
  | "tailwind-outside-atoms"
  | "context-outside-moto125-organisms"
  | "import-direction"
  | "moto125-sealed"
  | "one-component-per-file";

export type ComponentFile = {
  /** e.g. `shared/molecules/media/ZoomableImage/ZoomableImage.tsx` */
  rel: string;
  tree: "shared" | "moto125";
  layer: "atoms" | "molecules" | "organisms" | "other";
  isTsx: boolean;
  /** Source with comments stripped. */
  code: string;
};

export type Rule = {
  id: RuleId;
  /** One-line rule as stated in the skill. */
  description: string;
  check: (file: ComponentFile) => boolean;
};

const isSharedAtom = (f: ComponentFile) =>
  f.tree === "shared" && f.layer === "atoms";

/** Lowercase JSX tags (HTML and SVG): only shared/atoms may render them. */
function intrinsicTags(code: string): string[] {
  const tags = new Set<string>();
  for (const m of code.matchAll(/<([a-z][a-zA-Z0-9]*)(?=[\s>/])/g)) {
    tags.add(m[1]!);
  }
  return [...tags];
}

function importSpecifiers(code: string): string[] {
  return [...code.matchAll(/(?:from|import)\s*\(?\s*["']([^"']+)["']/g)].map(
    (m) => m[1]!,
  );
}

function topLevelDeclarations(code: string): number {
  const decl =
    /^(?:export\s+)?(?:default\s+)?(?:async\s+)?(?:function\s+[A-Za-z_$]|(?:const|let|var)\s+[A-Za-z_$])/gm;
  return (code.match(decl) ?? []).length;
}

export const RULES: Rule[] = [
  {
    id: "native-html",
    description:
      "R1 · JSX intrínseco (div, span, img, input, svg…) solo en shared/atoms. Si falta un atom, se crea.",
    check: (f) => f.isTsx && !isSharedAtom(f) && intrinsicTags(f.code).length > 0,
  },
  {
    id: "tailwind-outside-atoms",
    description:
      "R2 · className / cn / clsx / twMerge solo dentro de shared/atoms.",
    check: (f) =>
      !isSharedAtom(f) && /className\s*=|\bcn\(|\bclsx\(|\btwMerge\(/.test(f.code),
  },
  {
    id: "context-outside-moto125-organisms",
    description:
      "R3 · React Context (useContext, useUi, useUiMessages) solo en moto125/organisms.",
    check: (f) =>
      !(f.tree === "moto125" && f.layer === "organisms") &&
      /\buseContext\(|\buseUi\(|\buseUiMessages\(|contexts\/UiProvider/.test(
        f.code,
      ),
  },
  {
    id: "import-direction",
    description:
      "R4 · atoms ← molecules ← organisms; shared nunca importa moto125 ni domain-types.",
    check: (f) =>
      importSpecifiers(f.code).some((s) => {
        if (f.tree === "shared" && (/\/moto125\//.test(s) || s === "@moto125/domain-types"))
          return true;
        if (f.layer === "atoms" && /\/(molecules|organisms)\//.test(s)) return true;
        if (f.layer === "molecules" && /\/organisms\//.test(s)) return true;
        return false;
      }),
  },
  {
    id: "moto125-sealed",
    description:
      "R5 · moto125 es Sealed: sin slots, slotProps, useSlots, sx ni *.styles.",
    check: (f) =>
      f.tree === "moto125" &&
      /\bslots[=:?]|\bslotProps\b|\buseSlots\(|\bsx\s*[=:?]|\.styles\.js["']/.test(
        f.code,
      ),
  },
  {
    id: "one-component-per-file",
    description:
      "R6 · Un .tsx = una sola declaración de módulo (el componente). Helpers, constantes y subcomponentes van a .utils / .constants / .hooks / su propia carpeta.",
    check: (f) => f.isTsx && topLevelDeclarations(f.code) > 1,
  },
];

function stripComments(src: string): string {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1");
}

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (
      /\.(ts|tsx)$/.test(entry.name) &&
      !/\.(test|stories)\.tsx?$/.test(entry.name) &&
      !entry.name.endsWith(".d.ts")
    )
      out.push(full);
  }
  return out;
}

export function loadComponentFiles(componentsRoot: string): ComponentFile[] {
  return walk(componentsRoot).map((full) => {
    const rel = path.relative(componentsRoot, full).split(path.sep).join("/");
    const [tree, layer] = rel.split("/");
    return {
      rel,
      tree: tree as ComponentFile["tree"],
      layer: (["atoms", "molecules", "organisms"].includes(layer!)
        ? layer
        : "other") as ComponentFile["layer"],
      isTsx: rel.endsWith(".tsx"),
      code: stripComments(fs.readFileSync(full, "utf8")),
    };
  });
}

export function violations(files: ComponentFile[], rule: Rule): string[] {
  return files.filter(rule.check).map((f) => f.rel).sort();
}
