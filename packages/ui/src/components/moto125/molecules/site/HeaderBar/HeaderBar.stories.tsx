import type { Meta, StoryObj } from "@storybook/react";
import { HeaderBar } from "./HeaderBar";
import { SITE, SITE_SHELL_LABELS } from "@/__stories__/site";
import { Box } from "../../../../generic/atoms/layout/Box/Box";

const meta: Meta<typeof HeaderBar> = {
  title: "Moto125/Molecules/Site/HeaderBar",
  component: HeaderBar,
};
export default meta;

type Story = StoryObj<typeof HeaderBar>;

export const Default: Story = {
  render: (args) => (
    <Box sx={{ bg: "white", border: "primaryThick" }}>
      <HeaderBar {...args} />
    </Box>
  ),
  args: {
    siteName: SITE.name,
    logoUrl: SITE.logoUrl,
    navItems: [...SITE.navItems],
    onOpenMenu: () => undefined,
    searchLabels: SITE_SHELL_LABELS.searchLabels,
    navLabels: SITE_SHELL_LABELS.navLabels,
    mobileLabels: SITE_SHELL_LABELS.mobileLabels,
  },
};
