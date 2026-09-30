"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { Form } from "../../../../generic/atoms/layout/Form/Form.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { TextField } from "../../../../generic/atoms/forms/TextField/TextField.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { Pagination } from "../../../../generic/molecules/navigation/Pagination/Pagination.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { CatalogBrowseLayout } from "../../../../generic/molecules/layout/CatalogBrowseLayout/CatalogBrowseLayout.js";
import { SearchResultRow } from "../../../molecules/search/SearchResultRow/SearchResultRow.js";
import { MotoMediaGridItem } from "../../../atoms/MotoMediaGridItem/MotoMediaGridItem.js";
import { CompanyMediaCard } from "../../../molecules/media/CompanyMediaCard/CompanyMediaCard.js";
import { FilterChip } from "../../../../generic/molecules/forms/FilterChip/FilterChip.js";
import {
  catalogHref,
  serializeMotoCatalogQuery,
} from "../../../../../utils/catalog/searchParams.js";
import type { SearchTab } from "../../../../../utils/catalog/types.js";
import type { SearchViewProps } from "./SearchView.type.js";

function tabHref(formAction: string, q: string, tab: SearchTab): string {
  return catalogHref(formAction, {
    q: q || undefined,
    tab: tab === "articulos" ? undefined : tab,
  });
}

/** Search page UI: tabs for articles / motos / brands (text input only in chrome). */
export function SearchView({
  query,
  tab,
  formAction = "/buscar",
  articleResults = [],
  articleTotal = 0,
  articleRangeStart = 1,
  motoResults = [],
  motoTotal = 0,
  motoQuery,
  motoFacets: _motoFacets,
  motoPathname: _motoPathname = "/buscar",
  brandResults = [],
  brandTotal = 0,
  pagination,
}: SearchViewProps) {
  const m = useUiMessages();

  const motoHrefQuery = motoQuery
    ? serializeMotoCatalogQuery(motoQuery)
    : undefined;
  const brandHrefQuery = query ? { q: query } : undefined;

  const tabs: { id: SearchTab; label: string; count: number }[] = [
    { id: "articulos", label: m.catalog.tabArticles, count: articleTotal },
    { id: "motos", label: m.catalog.tabMotos, count: motoTotal },
    { id: "marcas", label: m.catalog.tabBrands, count: brandTotal },
  ];

  const activeTotal =
    tab === "motos" ? motoTotal : tab === "marcas" ? brandTotal : articleTotal;
  const rangeStart =
    tab === "articulos" ? articleRangeStart : activeTotal > 0 ? 1 : 0;
  const rangeEnd =
    tab === "articulos"
      ? articleRangeStart + articleResults.length - 1
      : tab === "motos"
        ? motoResults.length
        : brandResults.length;

  return (
    <CatalogBrowseLayout
      title={m.search.title}
      titleAppearance="page"
      toolbar={
        <Stack direction="row" gap="sm" wrap>
          {tabs.map((t) => (
            <FilterChip
              key={t.id}
              href={tabHref(formAction, query, t.id)}
              selected={tab === t.id}
              count={query ? t.count : undefined}
            >
              {t.label}
            </FilterChip>
          ))}
        </Stack>
      }
      search={
        <Form action={formAction} method="get" role="search">
          {tab !== "articulos" ? (
            <input type="hidden" name="tab" value={tab} />
          ) : null}
          <Stack direction="row" gap="sm" align="center">
            <TextField
              type="search"
              name="q"
              defaultValue={query}
              placeholder={m.catalog.searchPlaceholder}
              aria-label={m.search.title}
            />
            <Button type="submit" variant="outlined" className="!rounded-none">
              {m.search.submit}
            </Button>
          </Stack>
        </Form>
      }
      summary={
        query
          ? formatMessage(m.search.showing, {
              from: rangeStart,
              to: Math.max(rangeStart, rangeEnd),
              total: activeTotal,
            })
          : undefined
      }
      pagination={
        pagination && tab === "articulos" && pagination.totalPages > 1 ? (
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            hrefSpec={pagination.hrefSpec}
          />
        ) : undefined
      }
    >
      {!query ? null : activeTotal === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          {formatMessage(m.search.empty, { query })}
        </Text>
      ) : (
        <>
          {tab === "articulos" ? (
            <List gap="md">
              {articleResults.map(({ article, snippetHtml }) => (
                <SearchResultRow
                  key={article.documentId}
                  article={article}
                  snippetHtml={snippetHtml}
                />
              ))}
            </List>
          ) : null}

          {tab === "motos" ? (
            <EntityGrid columns={2} columnsMd={3} gap="lg">
              {motoResults.map(({ moto }) => (
                <MotoMediaGridItem
                  key={moto.documentId}
                  moto={moto}
                  hrefQuery={motoHrefQuery}
                />
              ))}
            </EntityGrid>
          ) : null}

          {tab === "marcas" ? (
            <EntityGrid columns={2} columnsMd={3} columnsLg={4} gap="lg">
              {brandResults.map(({ company }) => (
                <CompanyMediaCard
                  key={company.documentId}
                  company={company}
                  hrefQuery={brandHrefQuery}
                />
              ))}
            </EntityGrid>
          ) : null}
        </>
      )}
    </CatalogBrowseLayout>
  );
}
