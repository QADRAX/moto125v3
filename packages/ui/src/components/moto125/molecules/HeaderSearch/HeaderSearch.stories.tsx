import type { Meta, StoryObj } from "@storybook/react";
import { HeaderSearch } from "./HeaderSearch";

const meta: Meta<typeof HeaderSearch> = {
  title: "moto125/Molecules/HeaderSearch",
  component: HeaderSearch,
};
export default meta;

type Story = StoryObj<typeof HeaderSearch>;

export const Default: Story = {
  args: {
    onSearch: () => undefined,
  },
  decorators: [
    (Story) => (
      <ul className="p-6 list-none m-0">
        <Story />
      </ul>
    ),
  ],
};
