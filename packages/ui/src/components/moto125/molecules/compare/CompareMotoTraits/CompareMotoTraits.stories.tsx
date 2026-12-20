import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { esMessages } from "../../../../../messages/es.js";
import { CompareMotoTraits } from "./CompareMotoTraits";

const meta: Meta<typeof CompareMotoTraits> = {
  title: "Moto125/Molecules/Compare/CompareMotoTraits",
  component: CompareMotoTraits,
  args: { moto: compareMotos[0]!, labels: esMessages.compare },
};
export default meta;

export const Default: StoryObj<typeof CompareMotoTraits> = {};
