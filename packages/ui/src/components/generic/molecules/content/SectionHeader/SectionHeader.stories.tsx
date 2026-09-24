import type { Meta, StoryObj } from "@storybook/react";
import { SectionHeader } from "./SectionHeader";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor";

const meta: Meta<typeof SectionHeader> = {
  title: "Generic/Molecules/Content/SectionHeader",
  component: SectionHeader,
};
export default meta;

type Story = StoryObj<typeof SectionHeader>;

export const Default: Story = {
  args: {
    children: "Últimas noticias",
    action: <Anchor href="/articulos">Ver todas</Anchor>,
  },
};
