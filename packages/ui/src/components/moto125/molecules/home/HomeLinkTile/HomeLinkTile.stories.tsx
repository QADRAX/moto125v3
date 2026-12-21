import type { Meta, StoryObj } from "@storybook/react";
import { NoopLink } from "../../../../../__stories__/NoopLink";
import { HomeLinkTile } from "./HomeLinkTile";

const meta: Meta<typeof HomeLinkTile> = {
  title: "Moto125/Molecules/Home/HomeLinkTile",
  component: HomeLinkTile,
  args: {
    href: "#",
    picture: "Dibujo",
    title: "Moto naked",
    caption: "31 modelos",
    Link: NoopLink,
  },
};
export default meta;

export const Default: StoryObj<typeof HomeLinkTile> = {};
