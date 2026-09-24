import type { Meta, StoryObj } from "@storybook/react";
import { CompanyMediaCard } from "./CompanyMediaCard";
import { brandDetailFull } from "../../../../fixtures/loaders";

const meta: Meta<typeof CompanyMediaCard> = {
  title: "Moto125/Molecules/Media/CompanyMediaCard",
  component: CompanyMediaCard,
};
export default meta;

type Story = StoryObj<typeof CompanyMediaCard>;

export const Default: Story = {
  args: { company: brandDetailFull },
  decorators: [
    (Story) => (
      <div className="max-w-xs p-6">
        <Story />
      </div>
    ),
  ],
};
