"use client";

import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { Form } from "../../../../generic/atoms/layout/Form/Form.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { TextField } from "../../../../generic/atoms/forms/TextField/TextField.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { Pagination } from "../../../../generic/molecules/navigation/Pagination/Pagination.js";
import { PaginationPageSize } from "../../../../generic/molecules/navigation/PaginationPageSize/PaginationPageSize.js";
import { Grid } from "../../../../generic/molecules/layout/Grid/Grid.js";
import { BrowseLayout } from "../../browse/BrowseLayout/BrowseLayout.js";
import { SearchResultRow } from "../../../molecules/search/SearchResultRow/SearchResultRow.js";
import { MotoMediaGridItem } from "../../../molecules/media/MotoMediaGridItem/MotoMediaGridItem.js";
import { CompanyMediaCard } from "../../../molecules/media/CompanyMediaCard/CompanyMediaCard.js";
import { FilterChip } from "../../../../generic/molecules/forms/FilterChip/FilterChip.js";
import {
  catalogHref,
  serializeMotoCatalogQuery,
} from "../../../../../utils/catalog/searchParams.js";
import type { SearchTab } from "../../../../../utils/catalog/types.js";
import { DEFAULT_PAGE_SIZE } from "../../../../generic/molecules/navigation/Pagination/Pagination.constants.js";
import { pageSizeQueryRecord } from "../../../../generic/molecules/navigation/Pagination/Pagination.utils.js";
import type { SearchViewProps } from "./SearchView.type.js";
import { searchTabHref } from "./SearchView.utils.js";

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
  const { Link, navigate } = useUi();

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
  const activeResultCount =
    tab === "motos"
      ? motoResults.length
      : tab === "marcas"
        ? brandResults.length
        : articleResults.length;
  const rangeStart = activeTotal > 0 ? articleRangeStart : 0;
  const rangeEnd =
    activeTotal > 0 ? rangeStart + Math.max(0, activeResultCount - 1) : 0;

  return (
    <BrowseLayout
      title={m.search.title}
      titleAppearance="page"
      toolbar={
        <Stack direction="row" gap="sm" wrap>
          {tabs.map((t) => (
            <FilterChip
              key={t.id}
              href={searchTabHref(
                formAction,
                query,
                t.id,
                pagination?.pageSize != null
                  ? pageSizeQueryRecord(pagination.pageSize)
                  : undefined,
              )}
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
            <TextField type="hidden" name="tab" value={tab} />
          ) : null}
          {pagination?.pageSize != null &&
          pagination.pageSize !== DEFAULT_PAGE_SIZE ? (
            <TextField
              type="hidden"
              name="ps"
              value={String(pagination.pageSize)}
            />
          ) : null}
          <Stack direction="row" gap="sm" align="center">
            <TextField
              type="search"
              name="q"
              defaultValue={query}
              placeholder={m.catalog.searchPlaceholder}
              aria-label={m.search.title}
            />
            <Button type="submit" variant="outlined" rounded="none">
              {m.search.submit}
            </Button>
          </Stack>
        </Form>
      }
      summary={
        query ? (
          <>
            <Text component="span" variant="dockMeta" mb="none" opacity="muted">
              {formatMessage(m.search.showing, {
                from: rangeStart,
                to: Math.max(rangeStart, rangeEnd),
                total: activeTotal,
              })}
              {pagination?.pageSize != null ? " ·" : null}
            </Text>
            {pagination?.pageSize != null ? (
              <PaginationPageSize
                value={pagination.pageSize}
                options={pagination.pageSizeOptions}
                onChange={(size) => {
                  navigate(
                    catalogHref(pagination.hrefSpec.pathname, {
                      ...pagination.hrefSpec.query,
                      ...pageSizeQueryRecord(size),
                    }),
                  );
                }}
                labels={{
                  pageSize: m.pagination.pageSize,
                  pageSizeValue: m.pagination.pageSizeValue,
                }}
              />
            ) : null}
          </>
        ) : undefined
      }
      pagination={
        pagination && pagination.totalPages > 1 ? (
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            hrefSpec={pagination.hrefSpec}
            Link={Link}
            labels={m.pagination}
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
            <Grid columns={2} columnsMd={3} gap="lg">
              {motoResults.map(({ moto }) => (
                <MotoMediaGridItem
                  key={moto.documentId}
                  moto={moto}
                  hrefQuery={motoHrefQuery}
                />
              ))}
            </Grid>
          ) : null}

          {tab === "marcas" ? (
            <Grid columns={2} columnsMd={3} columnsLg={4} gap="lg">
              {brandResults.map(({ company }) => (
                <CompanyMediaCard
                  key={company.documentId}
                  company={company}
                  hrefQuery={brandHrefQuery}
                />
              ))}
            </Grid>
          ) : null}
        </>
      )}
    </BrowseLayout>
  );
}
