import type { ReactNode } from "react";
import { BrandsListHost } from "@/components/brands/BrandsListClient";

/**
 * Persists BrandsListView across /marcas ↔ /marcas/p/N.
 */
export default function BrandsListLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <BrandsListHost>{children}</BrandsListHost>;
}
