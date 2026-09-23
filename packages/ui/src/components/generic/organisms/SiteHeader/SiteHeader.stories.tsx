import type { Meta, StoryObj } from "@storybook/react";
import { SiteHeader } from "./SiteHeader";
import { SITE } from "../../../../stories/_helpers/site";

const meta: Meta<typeof SiteHeader> = {
  title: "Generic/Organisms/SiteHeader",
  component: SiteHeader,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof SiteHeader>;

export const WithLogoAndNav: Story = {
  args: {
    siteName: SITE.name,
    logoUrl: SITE.logoUrl,
    navItems: [...SITE.navItems],
  },
};
