import type { Meta, StoryObj } from "@storybook/react";
import { ButtonBase } from "./ButtonBase";
import { Stack } from "../../layout/Stack/Stack";
import { Box } from "../../layout/Box/Box";
import { Text } from "../../typography/Text/Text";

const meta: Meta<typeof ButtonBase> = {
  title: "Generic/Atoms/Actions/ButtonBase",
  component: ButtonBase,
  args: {
    focusRing: "dark",
    children: "Interactive root",
  },
  argTypes: {
    focusRing: {
      control: "select",
      options: ["dark", "light", "primary", "none"],
    },
  },
};
export default meta;

type Story = StoryObj<typeof ButtonBase>;

export const Default: Story = {
  render: (args) => (
    <Box sx={{ p: "lg" }}>
      <Stack gap="md">
        <ButtonBase
          {...args}
          sx={{ rounded: "md", px: "md", py: "sm", hoverBg: "subtle" }}
        >
          <Text component="span">Unstyled interactive root</Text>
        </ButtonBase>
        <ButtonBase disabled sx={{ rounded: "md", px: "md", py: "sm" }}>
          Disabled
        </ButtonBase>
      </Stack>
    </Box>
  ),
};
