import type { Meta, StoryObj } from "@storybook/react";
import { HiddenField } from "./HiddenField";

const meta: Meta<typeof HiddenField> = {
  title: "Shared/Atoms/Forms/HiddenField",
  component: HiddenField,
};
export default meta;

type Story = StoryObj<typeof HiddenField>;

/** Renders an invisible input; inspect the DOM to see it. */
export const Default: Story = {
  args: { name: "marcas", value: "honda" },
};
