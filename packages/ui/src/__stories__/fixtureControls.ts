import type { Article, Company, Moto } from "@moto125/domain-types";
import {
  articleDetailFullData,
  articleFeaturedHero,
  brandDetailFull,
  listArticles,
  listCompanies,
  listMotos,
  mirrorArticles,
  mirrorCompanies,
  mirrorMotos,
  motoDetailFull,
  motoFixtureKey,
} from "@moto125/ui-fixtures/loaders";

/** Storybook `argTypes` entry (loose to avoid coupling to Storybook internals). */
export type FixtureControl = Record<string, unknown>;

/**
 * Storybook Controls helpers — pick real mirror entities without hardcoding.
 *
 * Pattern:
 * ```tsx
 * args: { articleSlug: fixtureDefaults.articleSlug }
 * argTypes: { articleSlug: articleSlugControl() }
 * render: ({ articleSlug, ...rest }) => (
 *   <Card article={requireArticleBySlug(articleSlug)} {...rest} />
 * )
 * ```
 */

function articleLabel(a: Article): string {
  const type = a.articleType?.name ? ` · ${a.articleType.name}` : "";
  const body = (a.content?.length ?? 0) > 0 ? " · body" : "";
  return `${a.title ?? a.slug}${type}${body}`;
}

function motoLabel(m: Moto): string {
  const id = m.moto125Id != null ? ` · #${m.moto125Id}` : "";
  return `${m.fullName ?? m.modelName ?? motoFixtureKey(m)}${id}`;
}

function companyLabel(c: Company): string {
  return c.active === false ? `${c.name} (off)` : c.name;
}

export function articleSlugOptions(filter?: {
  withContent?: boolean;
  withCover?: boolean;
  type?: string;
}): string[] {
  return listArticles(filter).map((a) => a.slug);
}

export function articleSlugControl(
  filter?: Parameters<typeof articleSlugOptions>[0],
): FixtureControl {
  const articles = listArticles(filter);
  const options = articles.map((a) => a.slug);
  const labels = Object.fromEntries(
    articles.map((a) => [a.slug, articleLabel(a)]),
  );
  return {
    name: "article",
    description: "Artículo del mirror de fixtures",
    control: { type: "select", labels },
    options,
  };
}

export function motoKeyOptions(filter?: {
  activeOnly?: boolean;
  companyName?: string;
}): string[] {
  return listMotos(filter).map(motoFixtureKey);
}

export function motoKeyControl(
  filter?: Parameters<typeof motoKeyOptions>[0],
): FixtureControl {
  const motos = listMotos(filter);
  const options = motos.map(motoFixtureKey);
  const labels = Object.fromEntries(
    motos.map((m) => [motoFixtureKey(m), motoLabel(m)]),
  );
  return {
    name: "moto",
    description: "Moto del mirror (clave moto125Id)",
    control: { type: "select", labels },
    options,
  };
}

export function companyNameOptions(filter?: {
  activeOnly?: boolean;
  withImage?: boolean;
}): string[] {
  return listCompanies(filter).map((c) => c.name);
}

export function companyNameControl(
  filter?: Parameters<typeof companyNameOptions>[0],
): FixtureControl {
  const companies = listCompanies(filter);
  const options = companies.map((c) => c.name);
  const labels = Object.fromEntries(
    companies.map((c) => [c.name, companyLabel(c)]),
  );
  return {
    name: "company",
    description: "Marca del mirror",
    control: { type: "select", labels },
    options,
  };
}

export function fixtureLimitControl(
  max = Math.max(mirrorArticles.length, mirrorMotos.length, 24),
): FixtureControl {
  return {
    name: "limit",
    description: "Cuántas entidades del mirror usar",
    control: { type: "range", min: 1, max: Math.max(max, 1), step: 1 },
  };
}

export function articleTypeControl(): FixtureControl {
  const types = [
    "",
    ...new Set(
      mirrorArticles
        .map((a) => a.articleType?.name)
        .filter((t): t is string => Boolean(t)),
    ),
  ].sort();
  return {
    name: "articleType",
    description: "Filtrar por tipo (vacío = todos)",
    control: { type: "select" },
    options: types,
  };
}

/** Sensible defaults for interactive stories. */
export const fixtureDefaults = {
  articleSlug: articleFeaturedHero.slug,
  articleDetailSlug: articleDetailFullData.slug,
  motoKey: motoFixtureKey(motoDetailFull),
  companyName: brandDetailFull.name,
  limit: Math.min(12, Math.max(mirrorArticles.length, 1)),
} as const;

export const fixtureMirrorStats = {
  articles: mirrorArticles.length,
  motos: mirrorMotos.length,
  companies: mirrorCompanies.length,
} as const;
