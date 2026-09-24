import type { Meta, StoryObj } from "@storybook/react";
import { MenuPanel } from "./MenuPanel";
import { Text } from "../../typography/Text/Text";

const meta: Meta<typeof MenuPanel> = {
  title: "Generic/Atoms/Navigation/MenuPanel",
  component: MenuPanel,
};
export default meta;

type Story = StoryObj<typeof MenuPanel>;

export const Default: Story = {
  render: () => (
    <MenuPanel open className="relative static mt-0">
      <Text>Panel content when open</Text>
    </MenuPanel>
  ),
};
