"use client";

import {
  MotoView,
  type BreadcrumbItem,
} from "@moto125/ui";
import type { Article, Moto } from "@moto125/api-client";
import { UiAppProvider } from "@/components/providers/UiAppProvider";

export type MotoDetailClientProps = {
  moto: Moto;
  breadcrumbs: BreadcrumbItem[];
  relatedArticles?: Article[];
  generations?: Moto[];
  relatedByType?: Moto[];
  relatedByTypeHref?: string;
  relatedByBrand?: Moto[];
  relatedByBrandHref?: string;
};

export default function MotoDetailClient(props: MotoDetailClientProps) {
  return (
    <UiAppProvider>
      <MotoView {...props} />
    </UiAppProvider>
  );
}
