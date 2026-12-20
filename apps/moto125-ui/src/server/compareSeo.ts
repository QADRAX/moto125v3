import "server-only";
import type { Metadata, ResolvedMetadata } from "next";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import {
  areRivals,
  compareCanonicalHref,
  compareMotoName,
  rivalPairs,
  type CompareMoto,
} from "@moto125/ui";
import { getCompareMotos } from "@/server/compareMotos";
import { cutoutSources } from "@/server/motoCutout";

const number = new Intl.NumberFormat("es-ES", { useGrouping: "always" });
const list = new Intl.ListFormat("es-ES", { type: "conjunction" });

/** Figures worth a place in the description, when every moto has them. */
const FACTS: {
  label: string;
  unit: string;
  read: (moto: CompareMoto) => number | undefined;
}[] = [
  { label: "precio", unit: "€", read: (moto) => moto.price },
  {
    label: "velocidad máxima",
    unit: "km/h",
    read: (moto) => moto.test?.maxSpeed,
  },
  { label: "peso", unit: "kg", read: (moto) => moto.test?.weight },
];

function describe(motos: readonly CompareMoto[]): string {
  const names = motos.map(compareMotoName);
  if (names.length < 2)
    return `${names[0]} frente a otras motos y scooters 125: prestaciones medidas en nuestras pruebas, altura del asiento y ficha técnica.`;
  const facts = FACTS.flatMap(({ label, unit, read }) => {
    const values = motos.map(read).filter((value) => value != null);
    return values.length === motos.length
      ? [
          `${label} (${values.map((v) => number.format(v)).join(" / ")} ${unit})`,
        ]
      : [];
  });
  return `${names.join(" vs ")}: ${list.format([...facts, "aceleración", "ficha técnica"])}.`;
}

/** What search engines and social networks read of a comparator page. */
export function compareMetadata(
  motos: readonly CompareMoto[],
  state: ContentCacheRootState,
  site: ResolvedMetadata,
): Metadata {
  const ids = motos.map((moto) => moto.id);
  const photos = ids.flatMap((id) => {
    const moto = state.data.motos?.find((m) => m.moto125Id === id);
    return moto ? cutoutSources(moto).slice(0, 1) : [];
  });
  const names = motos.map(compareMotoName);
  const title =
    names.length > 1
      ? names.join(" vs ")
      : names.length
        ? `Comparar ${names[0]}`
        : "Comparador de motos y scooters 125";
  const description = motos.length
    ? describe(motos)
    : `Compara ${getCompareMotos(state).length} motos y scooters 125: aceleración, velocidad y peso medidos en nuestras pruebas, altura del asiento, precio y ficha técnica.`;
  const canonical = compareCanonicalHref(ids);
  // The page replaces these two blocks of the layout whole.
  const images = photos.length ? photos : site.openGraph?.images;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: site.openGraph?.siteName,
      locale: "es_ES",
      url: canonical,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      site: site.twitter?.site ?? undefined,
      title,
      description,
      images: photos.length ? photos.slice(0, 1) : site.twitter?.images,
    },
    // Any four motos make a page: only the comparisons with enough data count.
    robots:
      motos.length && !areRivals(motos)
        ? { index: false, follow: true }
        : undefined,
  };
}

/** Addresses of the comparisons for search engines. */
export function comparisonPages(
  state: ContentCacheRootState,
): { path: string; lastModified?: Date }[] {
  const updated = new Map(
    state.data.motos?.map((m) => [m.moto125Id, Date.parse(m.updatedAt)]),
  );
  return rivalPairs(getCompareMotos(state)).map((pair) => {
    const last = Math.max(...pair.map(({ id }) => updated.get(id) || 0));
    return {
      path: compareCanonicalHref(pair.map(({ id }) => id)),
      lastModified: last ? new Date(last) : undefined,
    };
  });
}
