import type { Meta, StoryObj } from "@storybook/react";
import { SectionHeading } from "./SectionHeading";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor";

const meta: Meta<typeof SectionHeading> = {
  title: "Shared/Molecules/Content/SectionHeading",
  component: SectionHeading,
};
export default meta;

export const Default: StoryObj<typeof SectionHeading> = {
  args: {
    children: "Modelos a la venta",
    count: 13,
    action: <Anchor href="/motos">Ver todos</Anchor>,
  },
};
