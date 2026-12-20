import type { Meta, StoryObj } from "@storybook/react";
import { COMPARE_RACES } from "@/utils/compare/race";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { esMessages } from "@/messages/es";
import { CompareLane } from "./CompareLane";

const meta: Meta<typeof CompareLane> = {
  title: "Moto125/Molecules/Compare/CompareLane",
  component: CompareLane,
  args: {
    race: COMPARE_RACES[2],
    moto: compareMotos[0]!,
    moment: { progress: 400, speed: 101 },
    maxSpeed: 120,
    gap: 0,
    winner: true,
    labels: esMessages.compare,
  },
};
export default meta;

export const Winner: StoryObj<typeof CompareLane> = {};
export const NotMeasured: StoryObj<typeof CompareLane> = {
  args: { moment: undefined, gap: undefined, winner: false },
};
