"use client";

import { useEffect } from "react";
import { compareMotoName, type CompareMoto } from "@moto125/ui";
import { useGAEvent } from "@/hooks/useGAEvent";

/** GA4 cuts longer values. */
const MAX_VALUE = 100;

/** Sent since the page was loaded: going back does not count twice. */
const sent = new Set<string>();

/** The visitor accepted analytics in the cookie dialog. */
const hasConsent = () =>
  /(?:^|; )m125-consent=(?:all|analytics)(?:;|$)/.test(document.cookie);

/** Whether `key` has to be sent now, and only once. */
function isNew(key: string): boolean {
  if (sent.has(key) || !window.gtag || !hasConsent()) return false;
  sent.add(key);
  return true;
}

/**
 * Tells Google Analytics which motos are compared: `compare_motos` for each
 * comparison and `compare_moto` for each moto in one.
 */
export function useCompareTracking(motos: readonly CompareMoto[]) {
  const { trackEvent } = useGAEvent();

  useEffect(() => {
    if (motos.length < 2) return;
    // The same motos in another order are the same comparison.
    const sorted = [...motos].sort((a, b) => (a.id < b.id ? -1 : 1));
    const ids = sorted.map((moto) => moto.id).join("-");
    if (isNew(ids))
      trackEvent("compare_motos", {
        comparison_ids: ids,
        comparison_names: sorted
          .map(compareMotoName)
          .join(" vs ")
          .slice(0, MAX_VALUE),
        motos_count: motos.length,
      });
    for (const moto of motos)
      if (isNew(`moto ${moto.id}`))
        trackEvent("compare_moto", {
          moto_id: moto.id,
          moto_name: compareMotoName(moto).slice(0, MAX_VALUE),
          moto_brand: moto.brand,
          moto_type: moto.type?.name,
        });
  }, [motos, trackEvent]);
}
