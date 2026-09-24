import type { Meta, StoryObj } from "@storybook/react";
import { MobileHeaderBar } from "./MobileHeaderBar";
import { SITE } from "../../../../stories/_helpers/site";

const meta: Meta<typeof MobileHeaderBar> = {
  title: "Moto125/Molecules/Chrome/MobileHeaderBar",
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
  },
};
