import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { esMessages } from "@/messages/es";
import { CompareFitFigure } from "./CompareFitFigure";

const meta: Meta<typeof CompareFitFigure> = {
  title: "Moto125/Molecules/Compare/CompareFitFigure",
  component: CompareFitFigure,
  args: {
    moto: compareMotos[0]!,
    riderHeight: 170,
    drawingWidth: 2430,
    labels: esMessages.compare.fit,
  },
  argTypes: {
    riderHeight: { control: { type: "range", min: 140, max: 200 } },
  },
};
export default meta;

export const Default: StoryObj<typeof CompareFitFigure> = {};
