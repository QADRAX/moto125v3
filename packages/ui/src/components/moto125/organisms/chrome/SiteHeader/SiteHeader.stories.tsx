import type { Meta, StoryObj } from "@storybook/react";
import { SiteHeader } from "./SiteHeader";
import { SITE } from "../../../../stories/_helpers/site";

const meta: Meta<typeof SiteHeader> = {
  title: "Moto125/Organisms/Chrome/SiteHeader",
  component: SiteHeader,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof SiteHeader>;

export const StickyLogoOnly: Story = {
  args: {
    siteName: SITE.name,
    logoUrl: SITE.logoUrl,
    navItems: [...SITE.navItems],
    sticky: true,
    onOpenMenu: () => undefined,
  },
};
