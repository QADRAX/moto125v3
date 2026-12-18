import type { Meta, StoryObj } from "@storybook/react";
import { Fade } from "./Fade";

const meta: Meta<typeof Fade> = {
  title: "Shared/Atoms/Layout/Fade",
  component: Fade,
  args: { visible: true, durationMs: 300, children: "Contenido con fade" },
};
export default meta;

type Story = StoryObj<typeof Fade>;

/** Toggle `visible` in the controls to see the transition. */
export const Default: Story = {};

export const Hidden: Story = { args: { visible: false } };
