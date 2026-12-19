"use client";

import type { ComponentProps } from "react";
import {
  MotosByTypeView,
  serializeMotoCatalogQuery,
  type BreadcrumbItem,
  type MotoCatalogQuery,
  type MotoFacetOptions,
} from "@moto125/ui";
import type { Company, Moto, MotoClass, MotoType } from "@moto125/api-client";
import { createPersistentList } from "@/components/browse/createPersistentList";
import { withPageSizeQuery } from "@/utils/pageSize";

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
    pageSize: number;
  };
};

type ViewProps = ComponentProps<typeof MotosByTypeView>;

const { Host, Portal } = createPersistentList<ViewProps>(MotosByTypeView);

export const MotosByTypeHost = Host;

function toViewProps({
  pagination,
  pathname,
  query,
  ...props
}: MotosByTypeClientProps): ViewProps {
  return {
    pathname,
    query,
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
              serializeMotoCatalogQuery(query),
              pagination.pageSize,
            ),
          },
        }
      : undefined,
  };
}

function syncKeyOf(props: MotosByTypeClientProps): string {
  const ids = props.motos.map((m) => m.documentId).join(",");
  return [
    props.pathname,
    props.pagination?.page ?? 1,
    props.pagination?.totalPages ?? 1,
    props.pagination?.pageSize ?? "",
    props.title,
    ids,
    JSON.stringify(serializeMotoCatalogQuery(props.query)),
  ].join("|");
}

export default function MotosByTypeClient(props: MotosByTypeClientProps) {
  return <Portal syncKey={syncKeyOf(props)} {...toViewProps(props)} />;
}
