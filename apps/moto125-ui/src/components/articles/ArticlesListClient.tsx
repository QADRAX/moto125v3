"use client";

import {
  ArticlesListView,
  serializeArticleCatalogQuery,
  type ArticleCatalogQuery,
  type ArticleFacetOptions,
  type BreadcrumbItem,
} from "@moto125/ui";
import type { Article } from "@moto125/api-client";

export type ArticlesListClientProps = {
  title: string;
  articles: Article[];
  titleVisuallyHidden?: boolean;
  pathname: string;
  query: ArticleCatalogQuery;
  facets: ArticleFacetOptions;
  showTipoFacet?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  pagination?: {
    page: number;
    totalPages: number;
  };
};

export default function ArticlesListClient({
  pagination,
  pathname,
  query,
  ...props
}: ArticlesListClientProps) {
  return (
    <ArticlesListView
      allEmphasis
      pathname={pathname}
      query={query}
      {...props}
      pagination={
        pagination
          ? {
              page: pagination.page,
              totalPages: pagination.totalPages,
              hrefSpec: {
                pathname,
                pagePathPrefix: `${pathname}/p`,
                query: serializeArticleCatalogQuery(query),
              },
            }
          : undefined
      }
    />
  );
}
