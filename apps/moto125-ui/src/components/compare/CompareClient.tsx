"use client";

import { CompareView, type CompareViewProps } from "@moto125/ui";
import { loadCompareMotos } from "@/utils/loadCompareMotos";
import { useCompareTracking } from "./useCompareTracking";

/** Comparator with the picker wired to the catalog endpoint. */
export function CompareClient(props: Omit<CompareViewProps, "loadMotos">) {
  useCompareTracking(props.motos);
  return <CompareView {...props} loadMotos={loadCompareMotos} />;
}
