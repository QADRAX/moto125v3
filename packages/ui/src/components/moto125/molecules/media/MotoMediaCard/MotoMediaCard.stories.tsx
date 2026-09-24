import type { Meta, StoryObj } from "@storybook/react";
import { MotoMediaCard } from "./MotoMediaCard";
import { requireMotoByFixtureKey } from "@moto125/ui-fixtures/loaders";
import {
  fixtureDefaults,
  motoKeyControl,
} from "../../../../../__stories__/fixtureControls";

type StoryArgs = { motoKey: string };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Molecules/Media/MotoMediaCard",
  args: { motoKey: fixtureDefaults.motoKey },
  argTypes: { motoKey: motoKeyControl() },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const FromMirror: Story = {
  render: ({ motoKey }) => (
    <div className="max-w-xs p-6">
      <MotoMediaCard moto={requireMotoByFixtureKey(motoKey)} />
    </div>
  ),
};
