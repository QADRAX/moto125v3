"use client";

import * as React from "react";
import type { Article } from "@moto125/domain-types";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { Grid } from "../../../../generic/molecules/layout/Grid/Grid.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Pagination } from "../../../../generic/molecules/navigation/Pagination/Pagination.js";
import { BrowseLayout } from "../../browse/BrowseLayout/BrowseLayout.js";
import { ArticleMediaCard } from "../../../molecules/media/ArticleMediaCard/ArticleMediaCard.js";
import { RelatedArticleRow } from "../../../molecules/article/RelatedArticleRow/RelatedArticleRow.js";
import { ArticleCatalogFilterBar } from "../../../organisms/catalog/ArticleCatalogFilterBar/ArticleCatalogFilterBar.js";
import { ArticleTypeMenu } from "../../../molecules/catalog/ArticleTypeMenu/ArticleTypeMenu.js";
import { ARTICLE_TYPE_MENU_ALL } from "../../../molecules/catalog/ArticleTypeMenu/ArticleTypeMenu.constants.js";
import { BrowsePaginationSummary } from "../../../molecules/catalog/BrowsePaginationSummary/BrowsePaginationSummary.js";
import { SortMenu } from "../../../molecules/catalog/SortMenu/SortMenu.js";
import { ViewMenu } from "../../../molecules/catalog/ViewMenu/ViewMenu.js";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { useBrowseQueryState } from "../../../../../hooks/useBrowseQueryState.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { filterArticles } from "../../../../../utils/catalog/filterArticles.js";
import { buildArticleFacetOptions } from "../../../../../utils/catalog/facets.js";
import {
  articleCatalogHref,
  articleSortOptions,
  articleTypePath,
  articleViewOptions,
  asArticleSort,
  buildArticleTypeMenuOptions,
  gridPropsForView,
  countArticleFiltersBadge,
  isListView,
  normalizeCatalogView,
} from "../../../../../utils/catalog/index.js";
import type { ArticleCatalogQuery } from "../../../../../utils/catalog/types.js";
import { pageSizeQueryRecord } from "../../../../generic/molecules/navigation/Pagination/Pagination.utils.js";
import type { ArticlesListViewProps } from "./ArticlesListView.type.js";

/** Articles index / type / paginated list view. */
export function ArticlesListView({
  title,
  articles: universe,
  breadcrumbs,
  pagination,
  allEmphasis = true,
  pathname,
  query: controlledQuery,
  facets: controlledFacets,
  onQueryChange: controlledOnChange,
  enableFilters = true,
  articleTypes,
  activeTipo,
  emptyMessage,
}: ArticlesListViewProps) {
  const m = useUiMessages();
  const { navigate, Link } = useUi();

  const { query, setQuery, patchQuery, interactive } =
    useBrowseQueryState<ArticleCatalogQuery>({
      query: controlledQuery,
      onQueryChange: controlledOnChange,
      defaultQuery: {},
      buildHref: pathname
        ? (next) =>
            articleCatalogHref(
              pathname,
              next,
              undefined,
              pagination?.pageSize != null
                ? pageSizeQueryRecord(pagination.pageSize)
                : undefined,
            )
        : undefined,
      navigate,
    });

  const [scopeTipo, setScopeTipo] = React.useState(
    activeTipo && activeTipo !== ARTICLE_TYPE_MENU_ALL
      ? activeTipo
      : ARTICLE_TYPE_MENU_ALL,
  );

  React.useEffect(() => {
    if (activeTipo != null) {
      setScopeTipo(
        activeTipo === ARTICLE_TYPE_MENU_ALL
          ? ARTICLE_TYPE_MENU_ALL
          : activeTipo,
      );
    }
  }, [activeTipo]);

  const typeOptions = React.useMemo(
    () =>
      buildArticleTypeMenuOptions({
        types: articleTypes,
        facets: controlledFacets,
        universe,
        allLabel: m.nav.allArticles,
      }),
    [articleTypes, controlledFacets, universe, m.nav.allArticles],
  );

  const scopedQuery = React.useMemo((): ArticleCatalogQuery => {
    if (scopeTipo === ARTICLE_TYPE_MENU_ALL) {
      const { tipos: _tipos, ...rest } = query;
      return rest;
    }
    return { ...query, tipos: [scopeTipo] };
  }, [query, scopeTipo]);

  const facets = React.useMemo(
    () => controlledFacets ?? buildArticleFacetOptions(universe, scopedQuery),
    [controlledFacets, universe, scopedQuery],
  );

  const visible = React.useMemo(() => {
    if (!enableFilters) return universe;
    if (interactive) return filterArticles(universe, scopedQuery);
    return universe;
  }, [enableFilters, interactive, universe, scopedQuery]);

  const showFilters =
    enableFilters &&
    (interactive || Boolean(pathname && controlledQuery && controlledFacets));

  const viewMode = normalizeCatalogView(query.view);
  const filterBarProps = {
    query,
    facets,
    onQueryChange: interactive ? setQuery : undefined,
    pathname: interactive ? undefined : pathname,
    embedded: true as const,
  };

  const trail = breadcrumbs ?? [{ label: m.nav.articulos }];

  const onPageSizeChange =
    pagination?.onPageSizeChange ??
    (pagination?.pageSize != null && pathname
      ? (size: number) => {
          navigate(
            articleCatalogHref(
              pathname,
              query,
              undefined,
              pageSizeQueryRecord(size),
            ),
          );
        }
      : undefined);

  const summary = !showFilters
    ? undefined
    : pagination ? (
        <BrowsePaginationSummary
          page={pagination.page}
          totalPages={pagination.totalPages}
          count={facets.resultCount}
          resultCountLabel={m.catalog.resultCount}
          pagedSummaryLabel={m.catalog.pagedSummary}
          pageSize={pagination.pageSize}
          pageSizeOptions={pagination.pageSizeOptions}
          onPageSizeChange={onPageSizeChange}
          pageSizeLabel={m.pagination.pageSize}
          pageSizeValueLabel={m.pagination.pageSizeValue}
        />
      ) : (
        formatMessage(m.catalog.resultCount, { count: facets.resultCount })
      );

  const onTypeChange = (nextTipo: string) => {
    if (interactive) {
      setScopeTipo(nextTipo);
      return;
    }
    const nextPath = articleTypePath(nextTipo);
    navigate(
      articleCatalogHref(
        nextPath,
        query,
        undefined,
        pagination?.pageSize != null
          ? pageSizeQueryRecord(pagination.pageSize)
          : undefined,
      ),
    );
  };

  return (
    <BrowseLayout
      breadcrumbs={trail}
      title={title}
      titleAppearance="page"
      summary={summary}
      filters={
        showFilters ? (
          <ArticleCatalogFilterBar
            {...filterBarProps}
            variant="facets"
            menuPlacement="bottom"
          />
        ) : undefined
      }
      filtersBadge={showFilters ? countArticleFiltersBadge(query) : undefined}
      scope={
        showFilters && typeOptions.length > 1 ? (
          <ArticleTypeMenu
            label={m.catalog.typeToggle}
            value={scopeTipo}
            options={typeOptions}
            defaultValue={ARTICLE_TYPE_MENU_ALL}
            onChange={onTypeChange}
          />
        ) : undefined
      }
      sort={
        showFilters ? (
          <SortMenu
            label={m.catalog.sortToggle}
            value={asArticleSort(query.sort ?? "date-desc")}
            options={articleSortOptions(m.catalog)}
            defaultValue="date-desc"
            onChange={(value) => patchQuery({ sort: asArticleSort(value) })}
          />
        ) : undefined
      }
      view={
        showFilters ? (
          <ViewMenu
            label={m.catalog.viewToggle}
            value={viewMode}
            options={articleViewOptions(m.catalog)}
            defaultValue="grid-3"
            onChange={(value) =>
              patchQuery({ view: normalizeCatalogView(value) })
            }
          />
        ) : undefined
      }
      pagination={
        pagination && !interactive && pagination.totalPages > 1 ? (
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            baseHref={pagination.baseHref}
            hrefSpec={pagination.hrefSpec}
            hrefForPage={pagination.hrefForPage}
            Link={Link}
            labels={m.pagination}
          />
        ) : undefined
      }
    >
      {visible.length === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          {emptyMessage ?? m.catalog.emptyFiltered}
        </Text>
      ) : isListView(viewMode) ? (
        <List gap="sm">
          {(visible as Article[]).map((article) => (
            <RelatedArticleRow
              key={article.documentId}
              article={article}
              fallbackTitle={m.related.articleFallback}
            />
          ))}
        </List>
      ) : (
        <Grid {...gridPropsForView(viewMode)} gap="md">
          {(visible as Article[]).map((article) => (
            <ArticleMediaCard
              key={article.documentId}
              article={article}
              emphasis={allEmphasis}
            />
          ))}
        </Grid>
      )}
    </BrowseLayout>
  );
}
