import type { Meta, StoryObj } from "@storybook/react";
import { BrandsListView } from "./BrandsListView";
import { listCompanies } from "@moto125/ui-fixtures/loaders";

const meta: Meta = {
  title: "Moto125/Organisms/Brand/BrandsListView",
  parameters: { layout: "fullscreen" },
};
export default meta;

export const FromMirror: StoryObj = {
  render: () => (
    <BrandsListView
      companies={listCompanies({ activeOnly: true })}
      breadcrumbs={[
        { label: "Inicio", href: "/" },
        { label: "Marcas" },
      ]}
    />
  ),
};
