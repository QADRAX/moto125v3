"use client";

import {
  MotosByTypeView,
  serializeMotoCatalogQuery,
  type BreadcrumbItem,
  type MotoCatalogQuery,
  type MotoFacetOptions,
} from "@moto125/ui";
import type { Company, Moto, MotoClass, MotoType } from "@moto125/api-client";

export type MotosByTypeClientProps = {
  title: string;
  motos: Moto[];
  breadcrumbs?: BreadcrumbItem[];
  pathname: string;
  query: MotoCatalogQuery;
  facets: MotoFacetOptions;
  popularityByMotoId?: Record<string, number>;
  iconCatalog?: {
    companies?: Company[];
    motoTypes?: MotoType[];
    motoClasses?: MotoClass[];
  };
  pagination?: {
    page: number;
    totalPages: number;
  };
};

export default function MotosByTypeClient({
  pagination,
  pathname,
  query,
  ...props
}: MotosByTypeClientProps) {
  return (
    <MotosByTypeView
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
                query: serializeMotoCatalogQuery(query),
              },
            }
          : undefined
      }
    />
  );
}
