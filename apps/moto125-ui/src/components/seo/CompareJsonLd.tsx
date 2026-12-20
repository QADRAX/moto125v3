import {
  compareCanonicalHref,
  compareHref,
  compareMotoName,
  esMessages,
  type CompareMoto,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import BreadcrumbsJsonLd from "./BreadcrumbsJsonLd";
import JsonLd from "./JsonLd";

/** Trail of a comparator page and, when it has motos, which ones. */
export async function CompareJsonLd({ motos }: { motos: CompareMoto[] }) {
  const state = await getMirrorState();
  const base = (
    state?.data?.config?.canonicalUrl ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    ""
  ).replace(/\/$/, "");
  const names = motos.map(compareMotoName);
  const name = names.join(" vs ");
  const url = base + compareCanonicalHref(motos.map((moto) => moto.id));

  return (
    <>
      <BreadcrumbsJsonLd
        crumbs={[
          { name: esMessages.nav.home, item: `${base}/` },
          { name: esMessages.compare.crumb, item: base + compareHref() },
          ...(motos.length ? [{ name, item: url }] : []),
        ]}
      />
      {motos.length > 1 ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name,
            url,
            numberOfItems: motos.length,
            itemListElement: motos.map((moto, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: names[i],
              url: `${base}/moto/${moto.id}`,
            })),
          }}
        />
      ) : null}
    </>
  );
}
