"use client";

import * as React from "react";
import type { Article } from "@moto125/domain-types";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { AutoFillGrid } from "../../../../generic/molecules/layout/AutoFillGrid/AutoFillGrid.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Pagination } from "../../../../generic/molecules/navigation/Pagination/Pagination.js";
import { CatalogBrowseLayout } from "../../catalog/CatalogBrowseLayout/CatalogBrowseLayout.js";
import { ArticleMediaCard } from "../../../molecules/media/ArticleMediaCard/ArticleMediaCard.js";
import { RelatedArticleRow } from "../../../molecules/article/RelatedArticleRow/RelatedArticleRow.js";
import { ArticleCatalogFilterBar } from "../../../molecules/catalog/ArticleCatalogFilterBar/ArticleCatalogFilterBar.js";
import { SortMenu } from "../../../molecules/catalog/SortMenu/SortMenu.js";
import { ViewMenu } from "../../../molecules/catalog/ViewMenu/ViewMenu.js";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { filterArticles } from "../../../../../utils/catalog/filterArticles.js";
import { buildArticleFacetOptions } from "../../../../../utils/catalog/facets.js";
import {
  articleCatalogHref,
  articleSortOptions,
  articleViewOptions,
  asArticleSort,
  autoFillGridPropsForView,
  countArticleFiltersBadge,
  isListView,
  normalizeCatalogView,
} from "../../../../../utils/catalog/index.js";
import type { ArticleCatalogQuery } from "../../../../../utils/catalog/types.js";
import type { ArticlesListViewProps } from "./ArticlesListView.type.js";

/** Articles index / type / paginated list view. */
export function ArticlesListView({
  title,
  articles: universe,
  breadcrumbs,
  pagination,
  allEmphasis = true,
  titleVisuallyHidden = false,
  pathname,
  query: controlledQuery,
  facets: controlledFacets,
  onQueryChange: controlledOnChange,
  enableFilters = true,
  showTipoFacet = true,
  emptyMessage,
}: ArticlesListViewProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const [internalQuery, setInternalQuery] = React.useState<ArticleCatalogQuery>(
    {},
  );

  const isControlled = controlledQuery !== undefined;
  const interactive = Boolean(controlledOnChange) || !isControlled;
  const query = isControlled ? controlledQuery! : internalQuery;
  const setQuery = controlledOnChange ?? setInternalQuery;

  const facets = React.useMemo(
    () => controlledFacets ?? buildArticleFacetOptions(universe, query),
    [controlledFacets, universe, query],
  );

  const visible = React.useMemo(() => {
    if (!enableFilters) return universe;
    if (interactive) return filterArticles(universe, query);
    return universe;
  }, [enableFilters, interactive, universe, query]);

  const showFilters =
    enableFilters &&
    (interactive || Boolean(pathname && controlledQuery && controlledFacets));

  const patchQuery = React.useCallback(
    (patch: Partial<ArticleCatalogQuery>) => {
      if (interactive) {
        setQuery({ ...query, ...patch });
        return;
      }
      if (pathname) {
        navigate(articleCatalogHref(pathname, query, patch));
      }
    },
    [interactive, setQuery, query, pathname, navigate],
  );

  const viewMode = normalizeCatalogView(query.view);
  const filterBarProps = {
    query,
    facets,
    showTipo: showTipoFacet,
    onQueryChange: interactive ? setQuery : undefined,
    pathname: interactive ? undefined : pathname,
    embedded: true as const,
  };

  const trail = breadcrumbs ?? [{ label: m.nav.articulos }];
  const pageTitle = titleVisuallyHidden ? title : title;

  const summary = !showFilters
    ? undefined
    : pagination && pagination.totalPages > 1
      ? formatMessage(m.catalog.pagedSummary, {
          page: pagination.page,
          totalPages: pagination.totalPages,
          count: facets.resultCount,
        })
      : formatMessage(m.catalog.resultCount, { count: facets.resultCount });

  return (
    <CatalogBrowseLayout
      breadcrumbs={trail}
      title={pageTitle}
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
          />
        ) : undefined
      }
    >
      {titleVisuallyHidden ? (
        <Heading level={1} appearance="page" visibility="srOnly" mb="none">
          {title}
        </Heading>
      ) : null}
      {visible.length === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          {emptyMessage ?? m.catalog.emptyFiltered}
        </Text>
      ) : isListView(viewMode) ? (
        <List gap="sm">
          {(visible as Article[]).map((article) => (
            <RelatedArticleRow key={article.documentId} article={article} />
          ))}
        </List>
      ) : (
        <AutoFillGrid {...autoFillGridPropsForView(viewMode)} gap="md">
          {(visible as Article[]).map((article) => (
            <ArticleMediaCard
              key={article.documentId}
              article={article}
              emphasis={allEmphasis}
            />
          ))}
        </AutoFillGrid>
      )}
    </CatalogBrowseLayout>
  );
}
