import type { Meta, StoryObj } from "@storybook/react";
import { GroupLabel } from "./GroupLabel";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor";

const meta: Meta<typeof GroupLabel> = {
  title: "Generic/Molecules/Layout/GroupLabel",
  component: GroupLabel,
};
export default meta;

type Story = StoryObj<typeof GroupLabel>;

export const Default: Story = {
  args: {
    label: "Scooter aventura",
    count: 4,
  },
};

export const WithLinkAndAction: Story = {
  args: {
    label: "Scooter aventura",
    count: 4,
    href: "/motos/scooter/aventura",
    action: (
      <Anchor href="/motos/scooter/aventura" typography="micro" tone="muted">
        Ver todas
      </Anchor>
    ),
  },
};
