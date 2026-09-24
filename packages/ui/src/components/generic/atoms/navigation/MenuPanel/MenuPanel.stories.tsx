import type { Meta, StoryObj } from "@storybook/react";
import { MenuPanel } from "./MenuPanel";
import { Text } from "../../typography/Text/Text";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof MenuPanel> = {
  title: "Generic/Atoms/Navigation/MenuPanel",
  component: MenuPanel,
  args: {
    open: true,
  },
  argTypes: {
    open: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof MenuPanel>;

export const Default: Story = {
  render: (args) => (
    <Box sx={{ p: "lg" }}>
      <MenuPanel {...args} sx={{ position: "static", mt: "none" }}>
        <Text>Panel content when open</Text>
      </MenuPanel>
    </Box>
  ),
};

export const Closed: Story = {
  render: () => (
    <Box sx={{ p: "lg" }}>
      <MenuPanel open={false} sx={{ position: "static", mt: "none" }}>
        <Text>Hidden when closed</Text>
      </MenuPanel>
    </Box>
  ),
};
