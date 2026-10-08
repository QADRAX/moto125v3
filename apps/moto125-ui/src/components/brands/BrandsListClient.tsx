"use client";

import type { ComponentProps } from "react";
import {
  BrandsListView,
  serializeBrandCatalogQuery,
  type BrandCatalogQuery,
  type BrandFacetOptions,
  type BrandListItem,
  type BreadcrumbItem,
} from "@moto125/ui";
import type { Article, Company, Moto } from "@moto125/api-client";
import { createPersistentList } from "@/components/browse/createPersistentList";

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

type ViewProps = ComponentProps<typeof BrandsListView>;

const { Host, Portal } = createPersistentList<ViewProps>(BrandsListView);

export const BrandsListHost = Host;

function toViewProps({
  pagination,
  pathname,
  query,
  ...props
}: BrandsListClientProps): ViewProps {
  return {
    pathname,
    query,
    ...props,
    pagination: pagination
      ? {
          page: pagination.page,
          totalPages: pagination.totalPages,
          hrefSpec: {
            pathname,
            pagePathPrefix: `${pathname}/p`,
            query: serializeBrandCatalogQuery(query),
          },
        }
      : undefined,
  };
}

function syncKeyOf(props: BrandsListClientProps): string {
  const ids = props.items
    ? props.items.map((row) => row.company.documentId).join(",")
    : props.companies.map((c) => c.documentId).join(",");
  return [
    props.pathname,
    props.pagination?.page ?? 1,
    props.pagination?.totalPages ?? 1,
    ids,
    serializeBrandCatalogQuery(props.query),
  ].join("|");
}

export default function BrandsListClient(props: BrandsListClientProps) {
  return <Portal syncKey={syncKeyOf(props)} {...toViewProps(props)} />;
}
