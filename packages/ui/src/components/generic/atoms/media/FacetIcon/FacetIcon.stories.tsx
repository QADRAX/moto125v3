import type { Meta, StoryObj } from "@storybook/react";
import { FacetIcon } from "./FacetIcon.js";

const meta: Meta<typeof FacetIcon> = {
  title: "generic/atoms/media/FacetIcon",
  component: FacetIcon,
};
export default meta;

type Story = StoryObj<typeof FacetIcon>;

export const Initials: Story = {
  args: { label: "Honda", size: "md", variant: "tile" },
};

export const Powertrain: Story = {
  args: { powertrainValue: "electrico", size: "lg" },
};
