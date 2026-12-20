import type { LoadCompareMotos } from "@moto125/ui";

/** Browser client of `/api/comparador`; the HTTP cache avoids repeated loads. */
export const loadCompareMotos: LoadCompareMotos = async () => {
  const res = await fetch("/api/comparador");
  if (!res.ok) throw new Error(`Compare catalog failed: ${res.status}`);
  return res.json();
};
