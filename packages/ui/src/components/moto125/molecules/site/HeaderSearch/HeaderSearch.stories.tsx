import type { Meta, StoryObj } from "@storybook/react";
import { HeaderSearch } from "./HeaderSearch";

const meta: Meta<typeof HeaderSearch> = {
  title: "Moto125/Molecules/Site/HeaderSearch",
  component: HeaderSearch,
};
export default meta;

type Story = StoryObj<typeof HeaderSearch>;

export const Default: Story = {
  args: {
    open: false,
    onOpen: () => undefined,
    labels: { open: "Buscar" },
  },
  decorators: [
    (Story) => (
      <ul className="p-6 list-none m-0">
        <Story />
      </ul>
    ),
  ],
};
