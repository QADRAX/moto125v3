import type { Meta, StoryObj } from "@storybook/react";
import { HeaderSearch } from "./HeaderSearch";
import { SITE_SHELL_LABELS } from "@/__stories__/site";

const meta: Meta<typeof HeaderSearch> = {
  title: "Moto125/Molecules/Site/HeaderSearch",
  component: HeaderSearch,
};
export default meta;

type Story = StoryObj<typeof HeaderSearch>;

export const Default: Story = {
  args: {
    onSearch: () => undefined,
    labels: SITE_SHELL_LABELS.searchLabels,
  },
  decorators: [
    (Story) => (
      <ul className="p-6 list-none m-0">
        <Story />
      </ul>
    ),
  ],
};
