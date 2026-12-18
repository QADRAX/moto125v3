import type { Meta, StoryObj } from "@storybook/react";
import { MenuOption } from "../MenuOption/MenuOption";
import { MenuOptionLabel } from "../MenuOptionLabel/MenuOptionLabel";
import { MenuOptionCheck } from "./MenuOptionCheck";

const meta: Meta<typeof MenuOptionCheck> = {
  title: "Shared/Atoms/Navigation/MenuOptionCheck",
  component: MenuOptionCheck,
  args: { checked: true, accent: false },
  render: (args) => (
    <MenuOption selected={args.checked}>
      <MenuOptionCheck {...args} />
      <MenuOptionLabel>Mostrar descatalogadas</MenuOptionLabel>
    </MenuOption>
  ),
};
export default meta;

type Story = StoryObj<typeof MenuOptionCheck>;

export const Checked: Story = {};
export const Unchecked: Story = { args: { checked: false } };
export const Accent: Story = { args: { accent: true } };
