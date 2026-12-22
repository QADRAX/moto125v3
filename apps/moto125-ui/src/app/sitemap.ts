import "server-only";
import type { MetadataRoute } from "next";
import { comparisonPages } from "@/server/compareSeo";
import { getMirrorState } from "@/server/dataMirror";
import {
  buildArticles,
  contentLastModified,
  buildArticleTypes,
  buildCompanies,
  buildComparisons,
  buildMotoClasses,
  buildMotos,
  buildMotoTypes,
  buildStatic,
} from "@/utils/sitemapUtils";

// The content mirror is not loaded during `next build`: prerendering would ship it empty.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const state = await getMirrorState();
  const base =
    state?.data?.config?.canonicalUrl ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://www.moto125.cc";

  const articles = state?.data?.articles ?? [];
  const companies = (state?.data?.companies ?? []).filter(
    (c) => c && c.active !== false
  );
  const classes = state?.data?.taxonomies?.motoClasses ?? [];
  const types = state?.data?.taxonomies?.motoTypes ?? [];
  const articleTypes = state?.data?.taxonomies?.articleTypes ?? [];
  const motos = state?.data?.motos ?? [];
  const now = contentLastModified(articles, motos, companies);

  return [
    ...buildStatic(base, now, articles.length),
    ...buildArticles(base, now, articles),
    ...buildArticleTypes(base, now, articleTypes, articles),
    ...buildCompanies(base, now, companies),
    ...buildMotoClasses(base, now, classes),
    ...buildMotoTypes(base, now, types),
    ...buildMotos(base, now, motos),
    ...buildComparisons(base, now, comparisonPages(state)),
  ];
}
