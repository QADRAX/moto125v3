"use client";

import { motoTestStamp } from "../../../../../moto125/utils/cardLinks.js";

import * as React from "react";
import {
  useUi,
  useCatalogLinks,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { Button } from "../../../../shared/atoms/actions/Button/Button.js";
import { HiddenField } from "../../../../shared/atoms/forms/HiddenField/HiddenField.js";
import { CloseIcon } from "../../../../shared/atoms/icons/CloseIcon.js";
import { SearchIcon } from "../../../../shared/atoms/icons/SearchIcon.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Form } from "../../../../shared/atoms/layout/Form/Form.js";
import { List } from "../../../../shared/atoms/layout/List/List.js";
import { Nav } from "../../../../shared/atoms/layout/Nav/Nav.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { EmptyState } from "../../../../shared/molecules/feedback/EmptyState/EmptyState.js";
import { FilterChip } from "../../../../shared/molecules/forms/FilterChip/FilterChip.js";
import { SearchField } from "../../../../shared/molecules/forms/SearchField/SearchField.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { Pagination } from "../../../../shared/molecules/navigation/Pagination/Pagination.js";
import { DEFAULT_PAGE_SIZE } from "../../../../shared/molecules/navigation/Pagination/Pagination.constants.js";
import { pageSizeQueryRecord } from "../../../../shared/molecules/navigation/Pagination/Pagination.utils.js";
import { BrowsePaginationSummary } from "../../../molecules/catalog/BrowsePaginationSummary/BrowsePaginationSummary.js";
import { SortMenu } from "../../../molecules/catalog/SortMenu/SortMenu.js";
import { CompanyMediaCard } from "../../../molecules/media/CompanyMediaCard/CompanyMediaCard.js";
import { MotoMediaGridItem } from "../../../molecules/media/MotoMediaGridItem/MotoMediaGridItem.js";
import { SearchResultRow } from "../../../molecules/search/SearchResultRow/SearchResultRow.js";
import { SearchRowSkeleton } from "../../../molecules/search/SearchRowSkeleton/SearchRowSkeleton.js";
import { BrowseLayout } from "../../browse/BrowseLayout/BrowseLayout.js";
import { ArticleCatalogFilterBar } from "../../catalog/ArticleCatalogFilterBar/ArticleCatalogFilterBar.js";
import {
  articleSortOptions,
  asArticleSort,
  countArticleFiltersBadge,
} from "../../../../../utils/catalog/index.js";
import {
  catalogHref,
  serializeMotoCatalogQuery,
} from "../../../../../utils/catalog/searchParams.js";
import type {
  ArticleCatalogQuery,
  SearchTab,
} from "../../../../../utils/catalog/types.js";
import type { SearchViewProps } from "./SearchView.type.js";
import {
  activeSearchFilters,
  searchArticlesHref,
  searchTabHref,
} from "./SearchView.utils.js";

/** Search page: field, result type tabs, article filters and results. */
export function SearchView({
  query,
  tab,
  formAction = "/buscar",
  status = "ready",
  onRetry,
  articleResults = [],
  articleTotal = 0,
  articleQuery = {},
  articleFacets,
  motoResults = [],
  motoTotal = 0,
  motoQuery,
  brandResults = [],
  brandTotal = 0,
  pagination,
}: SearchViewProps) {
  const m = useUiMessages();
  const { tests } = useCatalogLinks();
  const { Link, navigate } = useUi();
  const [text, setText] = React.useState(query);
  const [pending, startTransition] = React.useTransition();
  React.useEffect(() => setText(query), [query]);

  const go = (href: string) => startTransition(() => navigate(href));
  const pageSize =
    pagination?.pageSize != null
      ? pageSizeQueryRecord(pagination.pageSize)
      : undefined;
  const goArticles = (next: ArticleCatalogQuery) =>
    go(searchArticlesHref(formAction, query, next, pageSize));

  const ready = status === "ready";
  const showArticleTools =
    ready &&
    Boolean(query) &&
    tab === "articulos" &&
    articleFacets != null &&
    (articleTotal > 0 || countArticleFiltersBadge(articleQuery) > 0);
  const filters = showArticleTools
    ? activeSearchFilters(articleQuery, articleFacets)
    : [];

  const tabs: {
    id: SearchTab;
    label: string;
    total: number;
    heading: string;
  }[] = [
    {
      id: "articulos",
      label: m.catalog.tabArticles,
      total: articleTotal,
      heading: m.search.resultsArticles,
    },
    {
      id: "motos",
      label: m.catalog.tabMotos,
      total: motoTotal,
      heading: m.search.resultsMotos,
    },
    {
      id: "marcas",
      label: m.catalog.tabBrands,
      total: brandTotal,
      heading: m.search.resultsBrands,
    },
  ];
  const active = tabs.find((t) => t.id === tab) ?? tabs[0]!;
  const otherTabs = tabs.filter((t) => t.id !== tab && t.total > 0);

  return (
    <BrowseLayout
      title={m.search.title}
      titleAppearance="page"
      breadcrumbs={[{ label: m.search.title }]}
      filters={
        showArticleTools ? (
          <ArticleCatalogFilterBar
            query={articleQuery}
            facets={articleFacets}
            onQueryChange={goArticles}
            embedded
            variant="facets"
            menuPlacement="bottom"
          />
        ) : undefined
      }
      filtersBadge={
        showArticleTools ? countArticleFiltersBadge(articleQuery) : undefined
      }
      sort={
        showArticleTools ? (
          <SortMenu
            label={m.catalog.sortToggle}
            value={asArticleSort(articleQuery.sort ?? "date-desc")}
            options={articleSortOptions(m.catalog)}
            defaultValue="date-desc"
            onChange={(value) =>
              goArticles({ ...articleQuery, sort: asArticleSort(value) })
            }
          />
        ) : undefined
      }
      summary={
        ready && query && pagination && active.total > 0 ? (
          <BrowsePaginationSummary
            page={pagination.page}
            totalPages={pagination.totalPages}
            count={active.total}
            resultCountLabel={m.catalog.resultCount}
            pagedSummaryLabel={m.catalog.pagedSummary}
            pageSize={pagination.pageSize}
            pageSizeOptions={pagination.pageSizeOptions}
            onPageSizeChange={
              pagination.pageSize != null
                ? (size) =>
                    go(
                      catalogHref(pagination.hrefSpec.pathname, {
                        ...pagination.hrefSpec.query,
                        ...pageSizeQueryRecord(size),
                      }),
                    )
                : undefined
            }
            pageSizeLabel={m.pagination.pageSize}
            pageSizeValueLabel={m.pagination.pageSizeValue}
          />
        ) : undefined
      }
      pagination={
        ready && pagination && pagination.totalPages > 1 ? (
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
      <Stack gap="md">
        <Form
          action={formAction}
          method="get"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            go(
              searchTabHref(formAction, text.trim(), tab, {
                ...pageSize,
                sort: tab === "articulos" ? articleQuery.sort : undefined,
              }),
            );
          }}
        >
          <HiddenField name="tab" value={tab === "articulos" ? "" : tab} />
          <HiddenField
            name="ps"
            value={
              pagination?.pageSize != null &&
              pagination.pageSize !== DEFAULT_PAGE_SIZE
                ? String(pagination.pageSize)
                : ""
            }
          />
          <Stack direction="row" gap="sm" align="center">
            <SearchField
              value={text}
              onValueChange={setText}
              pending={pending}
              labels={{
                field: m.search.title,
                placeholder: m.catalog.searchPlaceholder,
                clear: m.search.clear,
              }}
            />
            <Button type="submit" variant="action" size="large">
              {m.search.submit}
            </Button>
          </Stack>
        </Form>

        {query && ready ? (
          <Nav aria-label={m.search.tabsAria}>
            <Stack direction="row" gap="sm" wrap>
              {tabs.map((t) => (
                <FilterChip
                  key={t.id}
                  href={searchTabHref(formAction, query, t.id, pageSize)}
                  Link={Link}
                  selected={t.id === tab}
                  count={t.total}
                >
                  {t.label}
                </FilterChip>
              ))}
            </Stack>
          </Nav>
        ) : null}

        {filters.length > 0 ? (
          <Stack direction="row" gap="sm" align="center" wrap>
            {filters.map((filter) => (
              <Button
                key={filter.key}
                variant="outlined"
                color="default"
                size="small"
                aria-label={formatMessage(m.search.removeFilter, {
                  label: filter.label,
                })}
                onClick={() => goArticles(filter.next)}
              >
                <Stack component="span" direction="row" align="center" gap="xs">
                  {filter.label}
                  <CloseIcon size={12} />
                </Stack>
              </Button>
            ))}
          </Stack>
        ) : null}

        <Text variant="caption" role="status" mb="none">
          {status === "loading" || pending
            ? m.search.loading
            : ready && query && active.total > 0
              ? formatMessage(active.heading, { count: active.total, query })
              : null}
        </Text>

        <Box
          aria-busy={pending || status === "loading"}
          opacity={pending ? "muted" : undefined}
        >
          {status === "loading" ? (
            <SearchRowSkeleton count={6} thumbSize="lg" />
          ) : status === "error" ? (
            <EmptyState
              role="alert"
              title={m.search.errorTitle}
              description={m.search.errorHint}
              action={
                onRetry ? (
                  <Button variant="outlined" color="default" onClick={onRetry}>
                    {m.search.retry}
                  </Button>
                ) : undefined
              }
            />
          ) : !query ? (
            <EmptyState
              icon={<SearchIcon size={32} />}
              title={m.search.initialTitle}
              description={m.search.initialHint}
            />
          ) : active.total === 0 ? (
            <EmptyState
              icon={<SearchIcon size={32} />}
              title={formatMessage(m.search.empty, { query })}
              description={m.search.emptyHint}
              action={
                otherTabs.length > 0 ? (
                  <Stack direction="row" gap="sm" justify="center" wrap>
                    {otherTabs.map((t) => (
                      <FilterChip
                        key={t.id}
                        href={searchTabHref(formAction, query, t.id, pageSize)}
                        Link={Link}
                      >
                        {formatMessage(t.heading, { count: t.total, query })}
                      </FilterChip>
                    ))}
                  </Stack>
                ) : undefined
              }
            />
          ) : tab === "motos" ? (
            <Grid columns={2} columnsMd={3} gap="lg">
              {motoResults.map(({ moto }) => (
                <MotoMediaGridItem
                  key={moto.documentId}
                  moto={moto}
                  hrefQuery={
                    motoQuery ? serializeMotoCatalogQuery(motoQuery) : undefined
                  }
                  stamp={motoTestStamp(
                    moto,
                    [moto.company?.name, moto.modelName]
                      .filter(Boolean)
                      .join(" "),
                    tests,
                    m.catalog.cardLinks,
                  )}
                />
              ))}
            </Grid>
          ) : tab === "marcas" ? (
            <Grid columns={2} columnsMd={3} columnsLg={4} gap="lg">
              {brandResults.map(({ company }) => (
                <CompanyMediaCard
                  key={company.documentId}
                  company={company}
                  hrefQuery={{ q: query }}
                />
              ))}
            </Grid>
          ) : (
            <Box bg="surface" border="default" rounded="lg" overflow="hidden">
              <List gap="none" divided>
                {articleResults.map(({ article, snippetHtml }) => (
                  <SearchResultRow
                    key={article.documentId}
                    article={article}
                    snippetHtml={snippetHtml}
                    query={query}
                    Link={Link}
                  />
                ))}
              </List>
            </Box>
          )}
        </Box>
      </Stack>
    </BrowseLayout>
  );
}
