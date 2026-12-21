import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { rankedMotos } from "@moto125/ui-fixtures/rankedMotos";
import { buildMotoRankings } from "../../../../../utils/compare/ranking";
import { HomeRankings } from "./HomeRankings";

const meta: Meta<typeof HomeRankings> = {
  title: "Moto125/Organisms/Home/HomeRankings",
  component: HomeRankings,
  args: {
    rankings: buildMotoRankings([
      ...rankedMotos,
      ...rankedMotos.map((moto) => ({
        ...moto,
        id: `s${moto.id}`,
        type: compareMotos[3]!.type,
        test: { ...moto.test!, weight: undefined },
      })),
    ]),
  },
};
export default meta;

export const Default: StoryObj<typeof HomeRankings> = {};
