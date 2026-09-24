"use client";

import * as React from "react";
import type { Article } from "@moto125/domain-types";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Pagination } from "../../../../generic/molecules/navigation/Pagination/Pagination.js";
import { ArticleEmphasisGrid } from "../../../molecules/media/ArticleEmphasisGrid/ArticleEmphasisGrid.js";
import { ArticleCatalogFilterBar } from "../../../molecules/catalog/ArticleCatalogFilterBar/ArticleCatalogFilterBar.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { filterArticles } from "../../../../../utils/catalog/filterArticles.js";
import { buildArticleFacetOptions } from "../../../../../utils/catalog/facets.js";
import type { ArticleCatalogQuery } from "../../../../../utils/catalog/types.js";
import type { ArticlesListViewProps } from "./ArticlesListView.type.js";

/** Articles index / type / paginated list view. */
export function ArticlesListView({
  title,
  articles: universe,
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

  return (
    <Container>
      <Heading
        level={1}
        appearance="page"
        mb="md"
        visibility={titleVisuallyHidden ? "srOnly" : undefined}
      >
        {title}
      </Heading>
      {showFilters ? (
        <ArticleCatalogFilterBar
          query={query}
          facets={facets}
          showTipo={showTipoFacet}
          onQueryChange={interactive ? setQuery : undefined}
          pathname={interactive ? undefined : pathname}
        />
      ) : null}
      {visible.length === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          {emptyMessage ?? m.catalog.emptyFiltered}
        </Text>
      ) : (
        <ArticleEmphasisGrid articles={visible as Article[]} allEmphasis={allEmphasis} />
      )}
      {pagination && !interactive ? (
        <Box mt="lg">
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            baseHref={pagination.baseHref}
            hrefSpec={pagination.hrefSpec}
            hrefForPage={pagination.hrefForPage}
          />
        </Box>
      ) : null}
    </Container>
  );
}
