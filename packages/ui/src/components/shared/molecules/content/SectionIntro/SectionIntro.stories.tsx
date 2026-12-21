import type { Meta, StoryObj } from "@storybook/react";
import { SectionIntro } from "./SectionIntro";

const meta: Meta<typeof SectionIntro> = {
  title: "Shared/Molecules/Content/SectionIntro",
  component: SectionIntro,
  args: {
    kicker: "Medido en nuestras pruebas",
    title: "Top 5 motos más rápidas",
    description: "Modelos a la venta para el carnet A1.",
    action: <a href="#">Ver todas</a>,
  },
};
export default meta;

export const Default: StoryObj<typeof SectionIntro> = {};
export const TitleOnly: StoryObj<typeof SectionIntro> = {
  args: { kicker: undefined, description: undefined, action: undefined },
};
