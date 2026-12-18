import type { Meta, StoryObj } from "@storybook/react";
import { MenuOption } from "../MenuOption/MenuOption";
import { MenuOptionLabel } from "./MenuOptionLabel";

const meta: Meta<typeof MenuOptionLabel> = {
  title: "Shared/Atoms/Navigation/MenuOptionLabel",
  component: MenuOptionLabel,
  args: { children: "Limpiar filtros" },
  render: (args) => (
    <MenuOption>
      <MenuOptionLabel {...args} />
    </MenuOption>
  ),
};
export default meta;

type Story = StoryObj<typeof MenuOptionLabel>;

export const Default: Story = {};
export const LongLabel: Story = {
  args: { children: "Una etiqueta muy larga que se recorta con puntos suspensivos" },
};
