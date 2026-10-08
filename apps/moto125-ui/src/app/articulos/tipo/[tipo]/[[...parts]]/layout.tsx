import type { ReactNode } from "react";
import { ArticlesListHost } from "@/components/articles/ArticlesListClient";

/**
 * Persists ArticlesListView across tipo list pagination.
 */
export default function ArticulosTipoListLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <ArticlesListHost>{children}</ArticlesListHost>;
}
