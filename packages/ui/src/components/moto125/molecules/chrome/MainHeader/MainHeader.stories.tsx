import type { Meta, StoryObj } from "@storybook/react";
import { MainHeader } from "./MainHeader";
import { SITE } from "../../../../stories/_helpers/site";

const meta: Meta<typeof MainHeader> = {
  title: "Moto125/Molecules/Chrome/MainHeader",
  component: MainHeader,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof MainHeader>;

export const StickyLogoOnly: Story = {
  args: {
    siteName: SITE.name,
    logoUrl: SITE.logoUrl,
    navItems: [...SITE.navItems],
    sticky: true,
    onOpenMenu: () => undefined,
  },
};
