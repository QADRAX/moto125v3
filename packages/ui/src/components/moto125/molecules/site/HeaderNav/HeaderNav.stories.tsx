import type { Meta, StoryObj } from "@storybook/react";
import { HeaderNav } from "./HeaderNav";
import { SITE, SITE_SHELL_LABELS } from "@/__stories__/site";

const meta: Meta<typeof HeaderNav> = {
  title: "Moto125/Molecules/Site/HeaderNav",
  component: HeaderNav,
};
export default meta;

type Story = StoryObj<typeof HeaderNav>;

export const Centered: Story = {
  args: {
    items: [...SITE.navItems],
    align: "center",
    searchLabels: SITE_SHELL_LABELS.searchLabels,
    navLabels: SITE_SHELL_LABELS.navLabels,
  },
  decorators: [
    (Story) => (
      <div className="p-6 bg-white border-b-[3px] border-[var(--color-primary)]">
        <div className="h-12 flex items-center">
          <div className="flex-1">
            <Story />
          </div>
        </div>
      </div>
    ),
  ],
};

export const Start: Story = {
  args: {
    items: [...SITE.navItems],
    align: "start",
    searchLabels: SITE_SHELL_LABELS.searchLabels,
    navLabels: SITE_SHELL_LABELS.navLabels,
  },
};
