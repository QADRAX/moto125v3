import type { Meta, StoryObj } from "@storybook/react";
import { SectionNav } from "./SectionNav";

const meta: Meta<typeof SectionNav> = {
  title: "Shared/Molecules/Navigation/SectionNav",
  component: SectionNav,
};
export default meta;

export const Default: StoryObj<typeof SectionNav> = {
  args: {
    ariaLabel: "Secciones de la página",
    items: [
      { id: "modelos", label: "Modelos", count: 13 },
      { id: "articulos", label: "Artículos", count: 158 },
    ],
  },
};
