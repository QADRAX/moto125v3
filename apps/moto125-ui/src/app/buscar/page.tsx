import "server-only";
import {
  buildArticleFacetOptions,
  filterArticles,
  filterMotos,
  makeArticleSnippet,
  normalizeSearchText,
  parseArticleCatalogSearchParams,
  parseMotoCatalogSearchParams,
  parseSearchQuery,
  parseSearchTab,
  SearchView,
  serializeArticleCatalogQuery,
} from "@moto125/ui";
import { catalogIconsFromState } from "@/server/catalogIconsFromState";
import { getMirrorState } from "@/server/dataMirror";
import { projectArticleForListCard } from "@/server/projectArticleCard";
import { parsePageSize, withPageSizeQuery } from "@/utils/pageSize";
import { getArticlesWithClasses } from "@/server/articlesWithClasses";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Buscar",
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function first(
  params: Record<string, string | string[] | undefined>,
  key: string,
): string {
  const v = params[key];
  if (Array.isArray(v)) return v[0] ?? "";
  return v ?? "";
}

export default async function SearchPage(props: Props) {
  const searchParams = await props.searchParams;
  const q = parseSearchQuery(first(searchParams, "q"));
  const tab = parseSearchTab(searchParams);
  let page = Math.max(1, Number(first(searchParams, "p")) || 1);

  const state = await getMirrorState();
  const articles = state ? getArticlesWithClasses(state) : [];
  const motos = state?.data?.motos ?? [];
  const companies = state?.data?.companies ?? [];

  const parsed = parseArticleCatalogSearchParams(searchParams);
  // The other tabs read `marca` too: it only narrows articles on their own tab.
  const articleQuery =
    tab === "articulos"
      ? { marcas: parsed.marcas, motos: parsed.motos, sort: parsed.sort }
      : {};
  const articleHits = q ? filterArticles(articles, { ...articleQuery, q }) : [];
  const articleFacets =
    q && tab === "articulos"
      ? buildArticleFacetOptions(
          articles,
          { ...articleQuery, q },
          catalogIconsFromState(state),
        )
      : undefined;

  const motoQuery = {
    ...parseMotoCatalogSearchParams(searchParams),
    q: q || undefined,
  };
  const motoFiltered = q ? filterMotos(motos, motoQuery) : [];

  const nq = normalizeSearchText(q);
  const activeCountByCompany = new Map<string, number>();
  if (q) {
    for (const m of motos) {
      if (!m.active) continue;
      const id = m.company?.documentId;
      if (!id) continue;
      activeCountByCompany.set(id, (activeCountByCompany.get(id) ?? 0) + 1);
    }
  }
  const brandHits = q
    ? companies
        .filter((c) => Boolean(c))
        .filter((c) => normalizeSearchText(c.name).includes(nq))
        .map((company) => ({
          company,
          activeMotoCount: activeCountByCompany.get(company.documentId) ?? 0,
        }))
        .sort((a, b) =>
          a.company.name.localeCompare(b.company.name, "es", {
            sensitivity: "base",
          }),
        )
    : [];

  const articleTotal = articleHits.length;
  const motoTotal = motoFiltered.length;
  const brandTotal = brandHits.length;

  const activeTotal =
    tab === "motos" ? motoTotal : tab === "marcas" ? brandTotal : articleTotal;
  const pageSize = parsePageSize(searchParams);
  const totalPages = Math.max(1, Math.ceil(activeTotal / pageSize));
  if (page > totalPages) page = totalPages;
  const start = (page - 1) * pageSize;

  const articleSlice =
    tab === "articulos"
      ? articleHits.slice(start, start + pageSize).map((article) => ({
          article: projectArticleForListCard(article),
          snippetHtml: q ? makeArticleSnippet(article, q) : undefined,
        }))
      : [];

  const motoSlice =
    tab === "motos"
      ? motoFiltered.slice(start, start + pageSize).map((moto) => ({ moto }))
      : [];

  const brandSlice =
    tab === "marcas" ? brandHits.slice(start, start + pageSize) : [];

  const searchQueryRecord: Record<string, string> =
    serializeArticleCatalogQuery(articleQuery);
  if (q) searchQueryRecord.q = q;
  if (tab && tab !== "articulos") searchQueryRecord.tab = tab;

  return (
    <SearchView
      query={q}
      tab={tab}
      articleResults={articleSlice}
      articleTotal={articleTotal}
      articleQuery={articleQuery}
      articleFacets={articleFacets}
      motoResults={motoSlice}
      motoTotal={motoTotal}
      motoQuery={motoQuery}
      brandResults={brandSlice}
      brandTotal={brandTotal}
      pagination={
        activeTotal > 0
          ? {
              page,
              totalPages,
              pageSize,
              hrefSpec: {
                pathname: "/buscar",
                query: withPageSizeQuery(searchQueryRecord, pageSize),
              },
            }
          : undefined
      }
    />
  );
}
