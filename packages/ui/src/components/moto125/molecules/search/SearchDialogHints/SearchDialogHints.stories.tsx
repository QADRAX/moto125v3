import type { Meta, StoryObj } from "@storybook/react";
import { SearchDialogHints } from "./SearchDialogHints";

const meta: Meta<typeof SearchDialogHints> = {
  title: "Moto125/Molecules/Search/SearchDialogHints",
  component: SearchDialogHints,
};
export default meta;

type Story = StoryObj<typeof SearchDialogHints>;

export const Default: Story = {
  args: {
    labels: { navigate: "Navegar", open: "Abrir", close: "Cerrar" },
  },
};
