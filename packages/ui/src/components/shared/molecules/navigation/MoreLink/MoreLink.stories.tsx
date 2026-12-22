import type { Meta, StoryObj } from "@storybook/react";
import { MoreLink } from "./MoreLink";

const meta: Meta<typeof MoreLink> = {
  title: "Shared/Molecules/Navigation/MoreLink",
  component: MoreLink,
  args: { href: "#", label: "Ver más" },
};
export default meta;

export const Default: StoryObj<typeof MoreLink> = {};
