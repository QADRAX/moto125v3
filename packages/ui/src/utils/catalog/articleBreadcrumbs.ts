import type { BreadcrumbItem } from "../../components/generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import { catalogHref } from "./searchParams.js";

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
