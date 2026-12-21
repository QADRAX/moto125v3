import type { Meta, StoryObj } from "@storybook/react";
import { HomeSection } from "./HomeSection";

const meta: Meta<typeof HomeSection> = {
  title: "Moto125/Organisms/Home/HomeSection",
  component: HomeSection,
  args: {
    kicker: "Catálogo",
    title: "Marcas",
    description: "Las marcas con modelos a la venta.",
    more: { href: "#", label: "Ver todas" },
    children: "Contenido",
  },
};
export default meta;

export const Default: StoryObj<typeof HomeSection> = {};
