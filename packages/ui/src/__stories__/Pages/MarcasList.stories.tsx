import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../PageShell";
import { BrandsListView } from "../../components/moto125/organisms/brand/BrandsListView/BrandsListView";
import { listCompanies, mirrorMotos } from "@moto125/ui-fixtures/loaders";

const meta: Meta = {
  title: "Pages/Marcas",
  parameters: { layout: "fullscreen" },
};
export default meta;

export const Listado: StoryObj = {
  name: "Listado (/marcas)",
  render: () => (
    <PageShell>
      <BrandsListView
        companies={listCompanies({ activeOnly: false })}
        motos={mirrorMotos}
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Marcas" },
        ]}
      />
    </PageShell>
  ),
};
