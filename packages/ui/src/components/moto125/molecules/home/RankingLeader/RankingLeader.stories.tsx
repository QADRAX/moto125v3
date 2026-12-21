import type { Meta, StoryObj } from "@storybook/react";
import { rankedMotos } from "@moto125/ui-fixtures/rankedMotos";
import { NoopLink } from "../../../../../__stories__/NoopLink";
import { buildMotoRankings } from "../../../../../utils/compare/ranking";
import { RankingLeader } from "./RankingLeader";

const meta: Meta<typeof RankingLeader> = {
  title: "Moto125/Molecules/Home/RankingLeader",
  component: RankingLeader,
  args: {
    entry: buildMotoRankings(rankedMotos)[0]!.entries[0]!,
    metric: "speed",
    readTest: "Leer la prueba",
    Link: NoopLink,
  },
};
export default meta;

export const Default: StoryObj<typeof RankingLeader> = {};
