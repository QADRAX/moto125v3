"use client";

import {
  ArticlesListView,
  type ArticleCatalogQuery,
  type ArticleFacetOptions,
} from "@moto125/ui";
import type { Article } from "@moto125/api-client";
import { UiAppProvider } from "@/components/providers/UiAppProvider";

export type ArticlesListClientProps = {
  title: string;
  articles: Article[];
  titleVisuallyHidden?: boolean;
  pathname: string;
  query: ArticleCatalogQuery;
  facets: ArticleFacetOptions;
  showTipoFacet?: boolean;
  pagination?: {
    page: number;
    totalPages: number;
    baseHref: string;
    hrefForPage: (page: number) => string;
  };
};

export default function ArticlesListClient(props: ArticlesListClientProps) {
  return (
    <UiAppProvider>
      <ArticlesListView allEmphasis {...props} />
    </UiAppProvider>
  );
}
