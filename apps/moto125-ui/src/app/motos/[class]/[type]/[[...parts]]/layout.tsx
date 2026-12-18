import type { ReactNode } from "react";
import { MotosByTypeHost } from "@/components/motos/MotosByTypeClient";

/**
 * Persists MotosByTypeView across type-list pagination.
 */
export default function MotosByTypeListLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <MotosByTypeHost>{children}</MotosByTypeHost>;
}
