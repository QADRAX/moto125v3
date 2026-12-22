import "server-only";
import { notFound } from "next/navigation";
import type { Metadata, ResolvingMetadata } from "next";
import {
  findMotoClassBySlug,
  findMotoTypeBySlug,
  buildMotosByTypePageModel,
} from "@/server/motosByTypePage";
import { getMirrorState } from "@/server/dataMirror";
import { parseListPageParts } from "@/server/parseListPageParts";
import { taxonomyTypeCrumbLabel } from "@moto125/ui";
import MotosByTypeClient from "@/components/motos/MotosByTypeClient";

type Props = {
  params: Promise<{ class: string; type: string; parts?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata(
  props: Props,
  _parent: ResolvingMetadata,
): Promise<Metadata> {
  const params = await props.params;
  const pageNum = parseListPageParts(params.parts) ?? 1;
  const state = await getMirrorState();
  const mc = findMotoClassBySlug(state, params.class);
  const mt = findMotoTypeBySlug(state, params.type);
  if (!mc || !mt) return { title: "Tipo no encontrado" };
  const typeTitle =
    taxonomyTypeCrumbLabel(mt, mc.name) || mt.fullName || mt.name || "";
  const base = `/motos/${params.class}/${params.type}`;
  return {
    title:
      pageNum > 1
        ? `${typeTitle} — ${mc.name} (Página ${pageNum})`
        : `${typeTitle} — ${mc.name}`,
    description: `${mc.name} ${typeTitle.toLowerCase()} de 125 cc: todos los modelos con precio, ficha técnica, pruebas y comparativas en Moto125.cc.${pageNum > 1 ? ` Página ${pageNum}.` : ""}`,
    alternates: {
      canonical: pageNum <= 1 ? base : `${base}/p/${pageNum}`,
    },
  };
}

export default async function MotosByTypeListPage(props: Props) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const pageNum = parseListPageParts(params.parts);
  if (pageNum == null) notFound();

  const state = await getMirrorState();
  const model = buildMotosByTypePageModel({
    state,
    classSlug: params.class,
    typeSlug: params.type,
    searchParams,
    page: pageNum,
  });
  if (!model || (pageNum > 1 && model.emptyPage)) notFound();

  return (
    <MotosByTypeClient
      title={model.title}
      motos={model.motos}
      pathname={model.pathname}
      query={model.query}
      facets={model.facets}
      popularityByMotoId={model.popularityByMotoId}
      iconCatalog={model.iconCatalog}
      breadcrumbs={model.breadcrumbs}
      pagination={model.pagination}
    />
  );
}
