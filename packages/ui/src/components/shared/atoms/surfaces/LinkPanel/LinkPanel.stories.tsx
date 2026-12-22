import type { Meta, StoryObj } from "@storybook/react";
import { LinkPanel } from "./LinkPanel";

const meta: Meta<typeof LinkPanel> = {
  title: "Shared/Atoms/Surfaces/LinkPanel",
  component: LinkPanel,
  args: {
    href: "#",
    picture: "Foto",
    children: "Honda SH 125i",
    footer: "4190 €",
    cue: "Ver ficha completa",
  },
};
export default meta;

export const Photo: StoryObj<typeof LinkPanel> = {};
export const Logo: StoryObj<typeof LinkPanel> = {
  args: { layout: "logo", footer: undefined, cue: "Ver todos sus modelos" },
};
