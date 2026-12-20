import type { Meta, StoryObj } from "@storybook/react";
import { ScaleFigure } from "./ScaleFigure";

const meta: Meta<typeof ScaleFigure> = {
  title: "Shared/Atoms/Media/ScaleFigure",
  component: ScaleFigure,
  args: {
    width: 2420,
    height: 2080,
    person: { height: 1700, leg: 829, x: 1000 },
    object: {
      src: "https://placehold.co/1024x1024/transparent/111111/png?text=Moto",
      crop: [0, 256, 1024, 512],
      sourceSize: [1024, 1024],
      x: 260,
      width: 2000,
      height: 1080,
    },
    mark: 800,
    label: "Person of 170 cm next to a moto",
  },
};
export default meta;

export const Default: StoryObj<typeof ScaleFigure> = {};
