import type { Meta, StoryObj } from "@storybook/react";
import { MenuSubmenu } from "../../../../shared/molecules/navigation/MenuSubmenu/MenuSubmenu";
import { CatalogFilterBar } from "./CatalogFilterBar";

const brandOptions = [
  { value: "honda", label: "Honda" },
  { value: "yamaha", label: "Yamaha" },
  { value: "kymco", label: "Kymco" },
];

const meta: Meta<typeof CatalogFilterBar> = {
  title: "Moto125/Organisms/Catalog/CatalogFilterBar",
  component: CatalogFilterBar,
  args: {
    embedded: false,
    summary: "128 motos",
    discontinuedToggle: { checked: false, onToggle: () => {} },
    onClear: () => {},
    children: (
      <MenuSubmenu
        id="marcas"
        label="Marca"
        options={brandOptions}
        value={["honda"]}
        multiple
        onChange={() => {}}
      />
    ),
  },
};
export default meta;

type Story = StoryObj<typeof CatalogFilterBar>;

/** Sticky panel with the "Filtros" menu toggle. */
export const Sticky: Story = {};

/** Inline inside a dock / drawer: no toggle, no summary. */
export const Embedded: Story = { args: { embedded: true } };

/** No active filters: the clear option is hidden. */
export const NoActiveFilters: Story = { args: { onClear: undefined } };
