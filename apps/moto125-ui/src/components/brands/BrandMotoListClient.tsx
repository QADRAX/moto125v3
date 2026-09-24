"use client";

import {
  BrandMotoSections,
  type MotoCatalogQuery,
  type MotoFacetOptions,
} from "@moto125/ui";
import type { Moto, MotoType } from "@moto125/api-client";
import { UiAppProvider } from "@/components/providers/UiAppProvider";

export type BrandMotoListClientProps = {
  motos?: Moto[] | null;
  motoTypes?: MotoType[] | null;
  title?: string;
  pathname: string;
  query: MotoCatalogQuery;
  facets: MotoFacetOptions;
  className?: string;
};

export default function BrandMotoListClient({
  className,
  ...props
}: BrandMotoListClientProps) {
  return (
    <UiAppProvider>
      <div className={className}>
        <BrandMotoSections {...props} />
      </div>
    </UiAppProvider>
  );
}
