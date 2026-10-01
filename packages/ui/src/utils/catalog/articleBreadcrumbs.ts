import type { BreadcrumbItem } from "../../components/generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import { catalogHref } from "./searchParams.js";
import { slugify } from "../slugify.js";

/** `/articulos` — index crumb only. */
export function buildArticlesIndexTrail(
  articlesLabel: string,
): BreadcrumbItem[] {
  return [{ label: articlesLabel }];
}

/** `/articulos/tipo/[tipo]` — Artículos → tipo. */
export function buildArticlesByTypeTrail(opts: {
  articlesLabel: string;
  typeLabel: string;
  hrefQuery?: Record<string, string | undefined>;
}): BreadcrumbItem[] {
  return [
    {
      label: opts.articlesLabel,
      href: catalogHref("/articulos", opts.hrefQuery ?? {}),
    },
    { label: opts.typeLabel },
  ];
}

/** Article detail — Artículos → tipo → título. */
export function buildArticleDetailTrail(opts: {
  articlesLabel: string;
  articleLabel: string;
  typeLabel?: string | null;
  /** Override type URL segment; defaults to slugify(typeLabel). */
  typeSlug?: string | null;
  hrefQuery?: Record<string, string | undefined>;
}): BreadcrumbItem[] {
  const crumbs: BreadcrumbItem[] = [
    {
      label: opts.articlesLabel,
      href: catalogHref("/articulos", opts.hrefQuery ?? {}),
    },
  ];

  const typeLabel = opts.typeLabel?.trim() || null;
  if (typeLabel) {
    const typeSlug = (opts.typeSlug?.trim() || slugify(typeLabel)).toLowerCase();
    crumbs.push({
      label: typeLabel,
      href: typeSlug
        ? catalogHref(`/articulos/tipo/${typeSlug}`, opts.hrefQuery ?? {})
        : undefined,
    });
  }

  crumbs.push({ label: opts.articleLabel });
  return crumbs;
}
