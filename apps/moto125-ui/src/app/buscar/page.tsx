import "server-only";
import {
  filterArticles,
  filterMotos,
  makeArticleSnippet,
  normalizeSearchText,
  parseMotoCatalogSearchParams,
  parseSearchTab,
  SearchView,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import { projectArticleForListCard } from "@/server/projectArticleCard";
import { parsePageSize, withPageSizeQuery } from "@/utils/pageSize";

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

  const articleHits = q ? filterArticles(articles, { q }) : [];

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

  const searchQueryRecord: Record<string, string> = {};
  if (q) searchQueryRecord.q = q;
  if (tab && tab !== "articulos") searchQueryRecord.tab = tab;

  return (
    <SearchView
      query={q}
      tab={tab}
      articleResults={articleSlice}
      articleTotal={articleTotal}
      articleRangeStart={activeTotal ? start + 1 : 0}
      motoResults={motoSlice}
      motoTotal={motoTotal}
      motoQuery={motoQuery}
      motoPathname="/buscar"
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
