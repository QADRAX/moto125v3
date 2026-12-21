import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { HomeTypes } from "./HomeTypes";

const meta: Meta<typeof HomeTypes> = {
  title: "Moto125/Organisms/Home/HomeTypes",
  component: HomeTypes,
  args: {
    types: [
      {
        type: compareMotos[0]!.type!,
        href: "/motos/moto/moto-deportiva",
        count: 9,
        minPrice: 3490,
      },
      {
        type: compareMotos[2]!.type!,
        href: "/motos/scooter/scooter-urbano",
        count: 1,
      },
    ],
  },
};
export default meta;

export const Default: StoryObj<typeof HomeTypes> = {};
