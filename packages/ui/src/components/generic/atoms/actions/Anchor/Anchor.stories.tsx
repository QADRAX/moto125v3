import type { Meta, StoryObj } from "@storybook/react";
import { Anchor } from "./Anchor";

const meta: Meta<typeof Anchor> = {
  title: "Generic/Atoms/Actions/Anchor",
  component: Anchor,
};
export default meta;

type Story = StoryObj<typeof Anchor>;

export const Default: Story = {
  args: {
    href: "/articulos",
    children: "Ver artículos",
    className: "text-[var(--color-primary)] hover:underline",
  },
};
