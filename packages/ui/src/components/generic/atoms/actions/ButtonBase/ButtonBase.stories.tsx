import type { Meta, StoryObj } from "@storybook/react";
import { ButtonBase } from "./ButtonBase";
import { Stack } from "../../layout/Stack/Stack";
import { Text } from "../../typography/Text/Text";

const meta: Meta<typeof ButtonBase> = {
  title: "Generic/Atoms/Actions/ButtonBase",
  component: ButtonBase,
};
export default meta;

type Story = StoryObj<typeof ButtonBase>;

export const Default: Story = {
  render: () => (
    <Stack gap="md" className="p-6">
      <ButtonBase className="rounded px-4 py-2 hover:bg-[var(--color-subtle)]">
        <Text component="span">Unstyled interactive root</Text>
      </ButtonBase>
      <ButtonBase disabled className="rounded px-4 py-2 opacity-50">
        Disabled
      </ButtonBase>
    </Stack>
  ),
};
