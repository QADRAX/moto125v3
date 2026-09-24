import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../PageShell";
import { MotosClassesView } from "../../components/moto125/organisms/motos/MotosClassesView/MotosClassesView";
import { MotosTypesView } from "../../components/moto125/organisms/motos/MotosTypesView/MotosTypesView";
import { MotosByTypeView } from "../../components/moto125/organisms/motos/MotosByTypeView/MotosByTypeView";
import {
  countMotosByClass,
  countMotosByType,
  listCompanies,
  listMotoClasses,
  listMotoTypes,
  listMotos,
  mirrorMotos,
} from "@moto125/ui-fixtures/loaders";
import { slugify } from "../../utils/slugify";

const iconCatalog = {
  companies: listCompanies({ activeOnly: false }),
  motoTypes: listMotoTypes(),
  motoClasses: listMotoClasses(),
};

const meta: Meta = {
  title: "Pages/Motos",
  parameters: { layout: "fullscreen" },
};
export default meta;

export const Clases: StoryObj = {
  name: "Clases (/motos)",
  render: () => (
    <PageShell>
      <MotosClassesView
        motoClasses={listMotoClasses()}
        motos={mirrorMotos}
        counts={countMotosByClass()}
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Motos" },
        ]}
      />
    </PageShell>
  ),
};

export const Tipos: StoryObj = {
  name: "Tipos (/motos/[class])",
  render: () => {
    const classes = listMotoClasses();
    const clazz = classes[0];
    if (!clazz) {
      return (
        <PageShell>
          <p>No hay clases en el mirror</p>
        </PageShell>
      );
    }
    const types = listMotoTypes({ className: clazz.name });
    const classMotos = mirrorMotos.filter(
      (m) => m.motoType?.motoClass?.documentId === clazz.documentId,
    );
    return (
      <PageShell>
        <MotosTypesView
          title={clazz.name}
          motoTypes={types.length ? types : listMotoTypes()}
          motos={classMotos.length ? classMotos : mirrorMotos}
          counts={countMotosByType()}
          breadcrumbs={[
            { label: "Inicio", href: "/" },
            { label: "Motos", href: "/motos" },
            { label: clazz.name },
          ]}
        />
      </PageShell>
    );
  },
};

/** Pick the motoType with the most models (incl. históricas) for a useful filter demo. */
function pickRichestType() {
  const counts = new Map<
    string,
    { id: string; name: string; fullName: string; className: string; n: number }
  >();
  for (const m of mirrorMotos) {
    const id = m.motoType?.documentId;
    if (!id) continue;
    const prev = counts.get(id);
    if (prev) {
      prev.n += 1;
    } else {
      counts.set(id, {
        id,
        name: m.motoType?.name ?? "",
        fullName: m.motoType?.fullName ?? m.motoType?.name ?? "Motos",
        className: m.motoType?.motoClass?.name ?? "Motos",
        n: 1,
      });
    }
  }
  return Array.from(counts.values()).sort((a, b) => b.n - a.n)[0];
}

export const PorTipo: StoryObj = {
  name: "Por tipo (/motos/[class]/[type])",
  render: () => {
    const richest = pickRichestType();
    const motos = richest
      ? listMotos({ motoTypeId: richest.id, activeOnly: false })
      : listMotos({ activeOnly: false, limit: 40 });
    const typeName =
      richest?.fullName ??
      motos[0]?.motoType?.fullName ??
      motos[0]?.motoType?.name ??
      "Motos";
    const className =
      richest?.className ?? motos[0]?.motoType?.motoClass?.name ?? "Motos";

    return (
      <PageShell>
        <MotosByTypeView
          title={typeName}
          motos={motos}
          iconCatalog={iconCatalog}
          breadcrumbs={[
            { label: "Inicio", href: "/" },
            { label: "Motos", href: "/motos" },
            {
              label: className,
              href: `/motos/${slugify(className)}`,
            },
            { label: typeName },
          ]}
        />
      </PageShell>
    );
  },
};
