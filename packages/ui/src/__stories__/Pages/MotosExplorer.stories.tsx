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
import {
  buildMotosByTypeTrail,
  buildMotosClassesTrail,
  buildMotosTypesTrail,
  taxonomyTypeCrumbLabel,
} from "../../utils/catalog/taxonomyBreadcrumbs";
import { formatMessage } from "../../messages/merge";
import { esMessages } from "../../messages/es";

const iconCatalog = {
  companies: listCompanies({ activeOnly: false }),
  motoTypes: listMotoTypes(),
  motoClasses: listMotoClasses(),
};

const trailCopy = {
  classes: esMessages.motos.classesCrumb,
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
        title={esMessages.motos.classesTitle}
        breadcrumbs={buildMotosClassesTrail(trailCopy)}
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
          title={formatMessage(esMessages.motos.typesTitle, {
            class: clazz.name,
          })}
          motoTypes={types.length ? types : listMotoTypes()}
          motos={classMotos.length ? classMotos : mirrorMotos}
          counts={countMotosByType()}
          breadcrumbs={buildMotosTypesTrail({
            copy: trailCopy,
            className: clazz.name,
          })}
          classSlug={slugify(clazz.name)}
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
    const className =
      richest?.className ?? motos[0]?.motoType?.motoClass?.name ?? "Motos";
    const type = {
      name: richest?.name ?? motos[0]?.motoType?.name,
      fullName:
        richest?.fullName ??
        motos[0]?.motoType?.fullName ??
        motos[0]?.motoType?.name,
    };
    const typeTitle = taxonomyTypeCrumbLabel(type, className) || "Motos";

    return (
      <PageShell>
        <MotosByTypeView
          title={typeTitle}
          motos={motos}
          iconCatalog={iconCatalog}
          breadcrumbs={buildMotosByTypeTrail({
            copy: trailCopy,
            className,
            classSlug: slugify(className),
            type,
          })}
        />
      </PageShell>
    );
  },
};
