import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { compareRaces } from "@/utils/compare/race";
import { CompareRace } from "./CompareRace";

const meta: Meta<typeof CompareRace> = {
  title: "Moto125/Organisms/Compare/CompareRace",
  component: CompareRace,
  args: { motos: compareMotos, races: compareRaces(compareMotos) },
};
export default meta;

export const Default: StoryObj<typeof CompareRace> = {};
