import type {
  MotoRanking,
  RankingGroupKey,
} from "../../../../../utils/compare/ranking.js";

export type HomeRankingsOwnProps = {
  /** At least one; the first one shows first. */
  rankings: MotoRanking[];
  /** Picture of each class (the PNG of its taxonomy); electric motos get the powertrain icon. */
  groupIcons?: Partial<Record<RankingGroupKey, string>>;
};

export type HomeRankingsProps = HomeRankingsOwnProps;
