import "server-only";
import { notFound } from "next/navigation";
import {
  findMotoClassBySlug,
  findMotoTypeBySlug,
  buildMotosByTypePageModel,
} from "@/server/motosByTypePage";
import { getMirrorState } from "@/server/dataMirror";
import { taxonomyTypeCrumbLabel } from "@moto125/ui";
import MotosByTypeClient from "@/components/motos/MotosByTypeClient";

export async function generateMetadata(props: {
  params: Promise<{ class: string; type: string }>;
}) {
  const params = await props.params;
  const state = await getMirrorState();
  const mc = findMotoClassBySlug(state, params.class);
  const mt = findMotoTypeBySlug(state, params.type);
  if (!mc || !mt) return { title: "Tipo no encontrado" };
  const typeTitle =
    taxonomyTypeCrumbLabel(mt, mc.name) || mt.fullName || mt.name || "";
  return {
    title: `${typeTitle} — ${mc.name}`,
    description: `Listado de motos ${mt.name} (${mc.name}).`,
    alternates: {
      canonical: "/motos/" + params.class + "/" + params.type,
    },
  };
}

export default async function MotosByTypePage(props: {
  params: Promise<{ class: string; type: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const state = await getMirrorState();
  const model = buildMotosByTypePageModel({
    state,
    classSlug: params.class,
    typeSlug: params.type,
    searchParams,
    page: 1,
  });
  if (!model) notFound();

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
