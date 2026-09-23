import type { Meta, StoryObj } from "@storybook/react";
import { SiteFooter } from "./SiteFooter";
import { SITE } from "../../../../stories/_helpers/site";

const meta: Meta<typeof SiteFooter> = {
  title: "Generic/Organisms/SiteFooter",
  component: SiteFooter,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof SiteFooter>;

export const Default: Story = {
  args: {
    siteName: SITE.name,
    siteDescription: SITE.description,
    logoUrl: SITE.logoUrl,
    navLinks: [...SITE.footerNav],
    socialLinks: [...SITE.social],
    bottom: { version: "0.1.0" },
  },
};
