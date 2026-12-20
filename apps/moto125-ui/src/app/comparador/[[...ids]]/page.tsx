import "server-only";
import type { Metadata, ResolvingMetadata } from "next";
import { redirect } from "next/navigation";
import {
  compareHref,
  compareTypes,
  parseCompareIds,
  type CompareMoto,
} from "@moto125/ui";
import { getCompareCatalog } from "@/server/compareMotos";
import { compareMetadata } from "@/server/compareSeo";
import { getCompareShowcase } from "@/server/compareShowcase";
import { getMirrorState } from "@/server/dataMirror";
import { CompareClient } from "@/components/compare/CompareClient";
import { CompareJsonLd } from "@/components/seo/CompareJsonLd";

type Props = { params: Promise<{ ids?: string[] }> };

async function load(params: Props["params"]) {
  const { ids = [] } = await params;
  const catalog = await getCompareCatalog(await getMirrorState());
  const byId = new Map(catalog.map((moto) => [moto.id, moto]));
  const motos = parseCompareIds(ids[0])
    .map((id) => byId.get(id))
    .filter((moto): moto is CompareMoto => Boolean(moto));
  return { catalog, motos, path: compareHref(ids), ids };
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { motos } = await load(params);
  return compareMetadata(motos, await getMirrorState(), await parent);
}

export default async function ComparePage({ params }: Props) {
  const { catalog, motos, path } = await load(params);
  // Unknown, repeated or extra ids: go to the address of what is shown.
  const clean = compareHref(motos.map((moto) => moto.id));
  if (path !== clean) redirect(clean);

  const types = compareTypes(catalog.filter((moto) => !motos.includes(moto)));

  return (
    <>
      <CompareJsonLd motos={motos} />
      <CompareClient
        motos={motos}
        showcase={
          motos.length
            ? undefined
            : await getCompareShowcase(await getMirrorState())
        }
        types={types}
      />
    </>
  );
}
