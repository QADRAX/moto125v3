import type { Meta, StoryObj } from "@storybook/react";
import { motoDetailFull } from "@moto125/ui-fixtures/loaders";
import { MotoHero } from "./MotoHero";

const meta: Meta<typeof MotoHero> = {
  title: "Moto125/Organisms/Moto/MotoHero",
  component: MotoHero,
  args: { moto: motoDetailFull },
};
export default meta;

export const FromMirror: StoryObj<typeof MotoHero> = {};
