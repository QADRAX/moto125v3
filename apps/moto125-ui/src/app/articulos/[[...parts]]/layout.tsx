import type { ReactNode } from "react";
import { ArticlesListHost } from "@/components/articles/ArticlesListClient";

/**
 * Persists ArticlesListView across /articulos ↔ /articulos/p/N so browse chrome
 * (filters, breadcrumbs, pagination dock) is not remounted on each page hop.
 */
export default function ArticulosListLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <ArticlesListHost>{children}</ArticlesListHost>;
}
