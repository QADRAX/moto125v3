import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { IconFacetMenu } from "./IconFacetMenu";
import { listCompanies } from "@moto125/ui-fixtures/loaders";
import { catalogSlug } from "../../../../../utils/catalog/normalize";
import type { FacetOption } from "../../../../../utils/catalog/types";
import { mediaUrl } from "../../../../../utils/mediaUrl";

const brandOptions: FacetOption[] = listCompanies({ activeOnly: false }).map(
  (c, i) => ({
    value: catalogSlug(c.name),
    label: c.name,
    count: Math.max(1, 20 - i),
    iconUrl: mediaUrl(c.image?.url) ?? undefined,
  }),
);

const meta: Meta<typeof IconFacetMenu> = {
  title: "Generic/Molecules/Forms/IconFacetMenu",
  component: IconFacetMenu,
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof IconFacetMenu>;

export const Default: Story = {
  render: () => {
    const [selected, setSelected] = React.useState<string[] | undefined>();
    return (
      <IconFacetMenu
        label="Marca"
        options={brandOptions.slice(0, 8)}
        selected={selected}
        onChange={setSelected}
      />
    );
  },
};

export const Searchable: Story = {
  name: "Searchable (marcas)",
  render: () => {
    const [selected, setSelected] = React.useState<string[] | undefined>();
    return (
      <div className="min-h-80 p-4">
        <IconFacetMenu
          label="Marca"
          options={brandOptions}
          selected={selected}
          searchable
          onChange={setSelected}
        />
      </div>
    );
  },
};
