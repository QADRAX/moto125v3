import type { Meta, StoryObj } from "@storybook/react";
import { MobileHeaderBar } from "./MobileHeaderBar";
import { SITE, SITE_SHELL_LABELS } from "@/__stories__/site";

const meta: Meta<typeof MobileHeaderBar> = {
  title: "Moto125/Molecules/Site/MobileHeaderBar",
  component: MobileHeaderBar,
  parameters: {
    viewport: { defaultViewport: "mobile1" },
  },
};
export default meta;

type Story = StoryObj<typeof MobileHeaderBar>;

export const Default: Story = {
  args: {
    siteName: SITE.name,
    logoUrl: SITE.logoUrl,
    menuOpen: false,
    onOpenMenu: () => undefined,
    labels: SITE_SHELL_LABELS.mobileLabels,
  },
};
