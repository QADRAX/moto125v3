import type { Meta, StoryObj } from "@storybook/react";
import { rankedMotos } from "@moto125/ui-fixtures/rankedMotos";
import { NoopLink } from "../../../../../__stories__/NoopLink";
import { buildMotoRankings } from "../../../../../utils/compare/ranking";
import { RankingRow } from "./RankingRow";

const [leader, second] = buildMotoRankings(rankedMotos)[0]!.entries;

const meta: Meta<typeof RankingRow> = {
  title: "Moto125/Molecules/Home/RankingRow",
  component: RankingRow,
  args: {
    entry: second!,
    metric: "speed",
    leader: leader!.value,
    last: leader!.value - 4,
    Link: NoopLink,
  },
};
export default meta;

export const Default: StoryObj<typeof RankingRow> = {};
