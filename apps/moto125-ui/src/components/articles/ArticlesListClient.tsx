"use client";

import type { ComponentProps } from "react";
import {
  ArticlesListView,
  serializeArticleCatalogQuery,
  type ArticleCatalogQuery,
  type ArticleFacetOptions,
  type ArticleTypeMenuOption,
  type BreadcrumbItem,
} from "@moto125/ui";
import type { Article } from "@moto125/api-client";
import { createPersistentList } from "@/components/browse/createPersistentList";
import { withPageSizeQuery } from "@/utils/pageSize";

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
    pageSize: number;
  };
};

type ViewProps = ComponentProps<typeof ArticlesListView>;

const { Host, Portal } = createPersistentList<ViewProps>(ArticlesListView);

export const ArticlesListHost = Host;

function toViewProps({
  pagination,
  pathname,
  query,
  articleTypes,
  activeTipo,
  ...props
}: ArticlesListClientProps): ViewProps {
  return {
    allEmphasis: true,
    pathname,
    query,
    articleTypes,
    activeTipo,
    ...props,
    pagination: pagination
      ? {
          page: pagination.page,
          totalPages: pagination.totalPages,
          pageSize: pagination.pageSize,
          hrefSpec: {
            pathname,
            pagePathPrefix: `${pathname}/p`,
            query: withPageSizeQuery(
              serializeArticleCatalogQuery(query),
              pagination.pageSize,
            ),
          },
        }
      : undefined,
  };
}

function syncKeyOf(props: ArticlesListClientProps): string {
  const ids = props.articles.map((a) => a.documentId).join(",");
  return [
    props.pathname,
    props.pagination?.page ?? 1,
    props.pagination?.totalPages ?? 1,
    props.pagination?.pageSize ?? "",
    props.activeTipo ?? "",
    props.title,
    ids,
    serializeArticleCatalogQuery(props.query),
  ].join("|");
}

export default function ArticlesListClient(props: ArticlesListClientProps) {
  return <Portal syncKey={syncKeyOf(props)} {...toViewProps(props)} />;
}
