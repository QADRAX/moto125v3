"use client";

import {
  BrandsListView,
  serializeBrandCatalogQuery,
  type BrandCatalogQuery,
  type BrandFacetOptions,
  type BrandListItem,
  type BreadcrumbItem,
} from "@moto125/ui";
import type { Article, Company, Moto } from "@moto125/api-client";

export type BrandsListClientProps = {
  companies: Company[];
  /** Precomputed rows for URL-controlled SSR (avoids shipping full catalogs). */
  items?: BrandListItem[];
  motos?: Moto[];
  articles?: Article[];
  breadcrumbs?: BreadcrumbItem[];
  pathname: string;
  query: BrandCatalogQuery;
  facets: BrandFacetOptions;
  pagination?: {
    page: number;
    totalPages: number;
  };
};

export default function BrandsListClient({
  pagination,
  pathname,
  query,
  ...props
}: BrandsListClientProps) {
  return (
    <BrandsListView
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
                query: serializeBrandCatalogQuery(query),
              },
            }
          : undefined
      }
    />
  );
}
