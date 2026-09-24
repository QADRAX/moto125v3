import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../PageShell";
import { MotosClassesView } from "../../components/moto125/organisms/motos/MotosClassesView/MotosClassesView";
import { MotosTypesView } from "../../components/moto125/organisms/motos/MotosTypesView/MotosTypesView";
import { MotosByTypeView } from "../../components/moto125/organisms/motos/MotosByTypeView/MotosByTypeView";
import {
  countMotosByClass,
  countMotosByType,
  listMotoClasses,
  listMotoTypes,
  listMotos,
} from "@moto125/ui-fixtures/loaders";
import { slugify } from "../../utils/slugify";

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
      return <PageShell><p>No hay clases en el mirror</p></PageShell>;
    }
    const types = listMotoTypes({ className: clazz.name });
    return (
      <PageShell>
        <MotosTypesView
          title={clazz.name}
          motoTypes={types.length ? types : listMotoTypes()}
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

export const PorTipo: StoryObj = {
  name: "Por tipo (/motos/[class]/[type])",
  render: () => {
    const motos = listMotos({ limit: 24 });
    const sample = motos[0];
    const typeName =
      sample?.motoType?.fullName ?? sample?.motoType?.name ?? "Motos";
    const className = sample?.motoType?.motoClass?.name ?? "Motos";
    return (
      <PageShell>
        <MotosByTypeView
          title={typeName}
          motos={motos}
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
