"use client";

import {
  MotosByTypeView,
  type MotoCatalogQuery,
  type MotoFacetOptions,
  type BreadcrumbItem,
} from "@moto125/ui";
import type { Moto } from "@moto125/api-client";
import { UiAppProvider } from "@/components/providers/UiAppProvider";

export type MotosByTypeClientProps = {
  title: string;
  motos: Moto[];
  breadcrumbs: BreadcrumbItem[];
  pathname: string;
  query: MotoCatalogQuery;
  facets: MotoFacetOptions;
};

export default function MotosByTypeClient(props: MotosByTypeClientProps) {
  return (
    <UiAppProvider>
      <MotosByTypeView {...props} />
    </UiAppProvider>
  );
}
