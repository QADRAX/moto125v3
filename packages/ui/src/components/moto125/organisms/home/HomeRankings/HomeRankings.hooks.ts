import * as React from "react";
import type {
  MotoRanking,
  RankingGroupKey,
  RankingMetricKey,
} from "../../../../../utils/compare/ranking.js";

/** Chosen ranking. The metric stays when the group changes, if it has it. */
export function useRankingChoice(rankings: readonly MotoRanking[]) {
  const [chosen, setGroup] = React.useState<RankingGroupKey>();
  const [metric, setMetric] = React.useState<RankingMetricKey>();
  const groups = [...new Set(rankings.map((ranking) => ranking.group))];
  const group = chosen ?? groups[0]!;
  const offered = rankings.filter((ranking) => ranking.group === group);
  return {
    current: offered.find((r) => r.metric === metric) ?? offered[0]!,
    groups,
    metrics: offered.map((ranking) => ranking.metric),
    setGroup,
    setMetric,
  };
}
