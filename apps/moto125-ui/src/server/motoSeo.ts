import "server-only";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { Moto } from "@moto125/api-client";
import { ARTICLE_DESCRIPTION_MAX_LENGTH } from "@moto125/ui";
import { getCompareMotos } from "@/server/compareMotos";

const number = new Intl.NumberFormat("es-ES", { useGrouping: "always" });
const list = new Intl.ListFormat("es-ES", { type: "conjunction" });

function clip(text: string): string {
  const s = text.trim().replace(/\s+/g, " ");
  if (s.length <= ARTICLE_DESCRIPTION_MAX_LENGTH) return s;
  const cut = s.slice(0, ARTICLE_DESCRIPTION_MAX_LENGTH);
  return cut.slice(0, cut.lastIndexOf(" ")).trimEnd() + "…";
}

/**
 * What a search result says about a moto page: the editor's description
 * when there is one, else its figures (price, measured top speed, power).
 */
export function describeMoto(
  moto: Moto,
  state: ContentCacheRootState,
): string {
  if (moto.description?.trim()) return clip(moto.description);

  const name = moto.fullName ?? moto.modelName;
  const kind = moto.motoType?.fullName ?? moto.motoType?.name;
  const known = getCompareMotos(state).find((m) => m.id === moto.moto125Id);

  const facts: string[] = [];
  if (known?.price) facts.push(`precio (${number.format(known.price)} €)`);
  if (known?.test?.maxSpeed)
    facts.push(`velocidad máxima medida (${number.format(known.test.maxSpeed)} km/h)`);
  if (known?.specs.powerCv)
    facts.push(`potencia (${number.format(known.specs.powerCv)} CV)`);

  const head = kind ? `${name}, ${kind.toLowerCase()}` : name;
  return clip(
    `${head}: ${list.format([...facts, "ficha técnica", "pruebas", "comparativas"])}.`,
  );
}
