import "server-only";
import { notFound } from "next/navigation";
import type { Metadata, ResolvingMetadata } from "next";
import {
  findMotoClassBySlug,
  findMotoTypeBySlug,
  buildMotosByTypePageModel,
} from "@/server/motosByTypePage";
import { getMirrorState } from "@/server/dataMirror";
import { taxonomyTypeCrumbLabel } from "@moto125/ui";
import MotosByTypeClient from "@/components/motos/MotosByTypeClient";

type Props = {
  params: Promise<{ class: string; type: string; page: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata(
  props: Props,
  _parent: ResolvingMetadata,
): Promise<Metadata> {
  const params = await props.params;
  const pageNum = Number(params.page);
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
    description: `Listado de motos ${mt.name} (${mc.name}).`,
    alternates: {
      canonical: pageNum <= 1 ? base : `${base}/p/${pageNum}`,
    },
  };
}

export default async function MotosByTypePagedPage(props: Props) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const pageNum = Number(params.page);
  if (!Number.isFinite(pageNum) || pageNum < 1) notFound();

  const state = await getMirrorState();
  const model = buildMotosByTypePageModel({
    state,
    classSlug: params.class,
    typeSlug: params.type,
    searchParams,
    page: pageNum,
  });
  if (!model || model.emptyPage) notFound();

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
