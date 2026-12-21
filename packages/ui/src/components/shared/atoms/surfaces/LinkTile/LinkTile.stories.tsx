import type { Meta, StoryObj } from "@storybook/react";
import { LinkTile } from "./LinkTile";

const meta: Meta<typeof LinkTile> = {
  title: "Shared/Atoms/Surfaces/LinkTile",
  component: LinkTile,
  args: { href: "#", picture: "Dibujo", children: "Moto naked" },
};
export default meta;

export const Default: StoryObj<typeof LinkTile> = {};
