import "server-only";
import {
  buildCatalogIconIndex,
  buildMotoFacetOptions,
  filterArticles,
  filterMotos,
  makeArticleSnippet,
  normalizeSearchText,
  parseMotoCatalogSearchParams,
  parseSearchTab,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import { PAGE_SIZE } from "@/constants";
import SearchClient from "@/components/search/SearchClient";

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
  const q = first(searchParams, "q").trim();
  const tab = parseSearchTab(searchParams);
  let page = Math.max(1, Number(first(searchParams, "p")) || 1);

  const state = await getMirrorState();
  const articles = state?.data?.articles ?? [];
  const motos = state?.data?.motos ?? [];
  const companies = state?.data?.companies ?? [];

  const articleHits = q
    ? filterArticles(articles, { q }).map((article) => ({
        article,
        snippetHtml: makeArticleSnippet(article, q),
      }))
    : [];

  const motoQuery = {
    ...parseMotoCatalogSearchParams(searchParams),
    q: q || undefined,
  };
  const motoFiltered = q ? filterMotos(motos, motoQuery) : [];
  const icons = buildCatalogIconIndex({
    companies: state?.data?.companies,
    motoTypes: state?.data?.taxonomies?.motoTypes,
    motoClasses: state?.data?.taxonomies?.motoClasses,
  });
  const motoFacets = buildMotoFacetOptions(motos, motoQuery, icons);

  const nq = normalizeSearchText(q);
  const brandHits = q
    ? companies
        .filter((c) => Boolean(c))
        .filter((c) => normalizeSearchText(c.name).includes(nq))
        .map((company) => ({
          company,
          activeMotoCount: motos.filter(
            (m) =>
              m.active && m.company?.documentId === company.documentId,
          ).length,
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

  const totalPages = Math.max(1, Math.ceil(articleTotal / PAGE_SIZE));
  if (page > totalPages) page = totalPages;
  const start = (page - 1) * PAGE_SIZE;
  const articleSlice = articleHits.slice(start, start + PAGE_SIZE);

  const searchQueryRecord: Record<string, string> = {};
  if (q) searchQueryRecord.q = q;
  if (tab && tab !== "articulos") searchQueryRecord.tab = tab;

  return (
    <SearchClient
      query={q}
      tab={tab}
      articleResults={articleSlice}
      articleTotal={articleTotal}
      articleRangeStart={articleTotal ? start + 1 : 0}
      motoResults={motoFiltered.map((moto) => ({ moto }))}
      motoTotal={motoTotal}
      motoQuery={motoQuery}
      motoFacets={motoFacets}
      motoPathname="/buscar"
      brandResults={brandHits}
      brandTotal={brandTotal}
      pagination={
        tab === "articulos" && articleTotal > 0
          ? {
              page,
              totalPages,
              hrefSpec: {
                pathname: "/buscar",
                query: searchQueryRecord,
              },
            }
          : undefined
      }
    />
  );
}
