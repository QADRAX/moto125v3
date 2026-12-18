import type { Article } from "@moto125/domain-types";
import { catalogSlug } from "./normalize.js";
import type { ArticleFacetOptions } from "./types.js";

/** Canonical “all types” scope value for article type menus. */
export const ARTICLE_TYPE_SCOPE_ALL = "all";

export type ArticleTypeMenuOption = {
  value: string;
  label: string;
};

export type ArticleTypeMenuInput = {
  slug?: string | null;
  label?: string | null;
  name?: string | null;
  value?: string | null;
};

function toUpperCamelCase(input?: string | null): string {
  if (!input) return "";
  return input
    .toLowerCase()
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** Path for article type scope (`all` → `/articulos`). */
export function articleTypePath(tipo: string): string {
  if (!tipo || tipo === ARTICLE_TYPE_SCOPE_ALL) return "/articulos";
  return `/articulos/tipo/${tipo}`;
}

/**
 * Build article type menu options. Prefers explicit `types`, else facet tipos,
 * else distinct types from the article universe.
 */
export function buildArticleTypeMenuOptions(opts: {
  types?: ArticleTypeMenuInput[] | ArticleTypeMenuOption[] | null;
  facets?: Pick<ArticleFacetOptions, "tipos"> | null;
  universe?: readonly Article[] | null;
  allLabel: string;
}): ArticleTypeMenuOption[] {
  const all: ArticleTypeMenuOption = {
    value: ARTICLE_TYPE_SCOPE_ALL,
    label: opts.allLabel,
  };

  let rest: ArticleTypeMenuOption[] = [];

  if (opts.types?.length) {
    rest = opts.types
      .map((t) => {
        const value =
          ("value" in t && t.value) ||
          ("slug" in t && t.slug) ||
          catalogSlug(
            ("name" in t && t.name) || ("label" in t && t.label) || "",
          );
        const label =
          ("label" in t && t.label) ||
          ("name" in t && t.name) ||
          toUpperCamelCase(value || "");
        if (!value) return null;
        return { value, label: label || toUpperCamelCase(value) };
      })
      .filter((x): x is ArticleTypeMenuOption => Boolean(x));
  } else if (opts.facets?.tipos?.length) {
    rest = opts.facets.tipos.map((t) => ({
      value: t.value,
      label: toUpperCamelCase(t.label || t.value),
    }));
  } else if (opts.universe?.length) {
    const seen = new Map<string, string>();
    for (const a of opts.universe) {
      const name = a.articleType?.name;
      if (!name) continue;
      const slug = catalogSlug(name);
      if (slug && !seen.has(slug)) seen.set(slug, toUpperCamelCase(name));
    }
    rest = Array.from(seen.entries())
      .sort((a, b) => a[1].localeCompare(b[1], "es", { sensitivity: "base" }))
      .map(([value, label]) => ({ value, label }));
  }

  return [
    all,
    ...rest.filter((o) => o.value !== ARTICLE_TYPE_SCOPE_ALL),
  ];
}
