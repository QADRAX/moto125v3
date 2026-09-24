import type { Meta, StoryObj } from "@storybook/react";
import { BadgeLink } from "./BadgeLink";
import { Stack } from "../../../atoms/layout/Stack/Stack";

const meta: Meta<typeof BadgeLink> = {
  title: "Generic/Molecules/Navigation/BadgeLink",
  component: BadgeLink,
};
export default meta;

type Story = StoryObj<typeof BadgeLink>;

export const Default: Story = {
  render: () => (
    <Stack direction="row" gap="sm" className="p-6 flex-wrap">
      <BadgeLink href="/articulos/tipo/pruebas">PRUEBAS</BadgeLink>
      <BadgeLink href="/articulos/tipo/actualidad" variant="outlined">
        ACTUALIDAD
      </BadgeLink>
    </Stack>
  ),
};
