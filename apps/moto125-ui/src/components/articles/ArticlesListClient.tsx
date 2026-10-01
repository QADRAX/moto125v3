"use client";

import {
  ArticlesListView,
  serializeArticleCatalogQuery,
  type ArticleCatalogQuery,
  type ArticleFacetOptions,
  type ArticleTypeMenuOption,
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
  articleTypes?: ArticleTypeMenuOption[];
  activeTipo?: string;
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
  articleTypes,
  activeTipo,
  ...props
}: ArticlesListClientProps) {
  return (
    <ArticlesListView
      allEmphasis
      pathname={pathname}
      query={query}
      articleTypes={articleTypes}
      activeTipo={activeTipo}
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
