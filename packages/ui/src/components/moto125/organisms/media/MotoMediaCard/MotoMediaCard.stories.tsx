import type { Meta, StoryObj } from "@storybook/react";
import { MotoMediaCard } from "./MotoMediaCard";
import { motoDetailFull } from "../../../../fixtures/loaders";

const meta: Meta<typeof MotoMediaCard> = {
  title: "Moto125/Organisms/Media/MotoMediaCard",
  component: MotoMediaCard,
};
export default meta;

type Story = StoryObj<typeof MotoMediaCard>;

export const Default: Story = {
  args: { moto: motoDetailFull },
  decorators: [
    (Story) => (
      <div className="max-w-xs p-6">
        <Story />
      </div>
    ),
  ],
};
