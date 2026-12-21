import type {
  RankingEntry,
  RankingMetricKey,
} from "../../../../../utils/compare/ranking.js";
import type { UiLinkComponent } from "../../../../../types/link.js";

export type RankingRowOwnProps = {
  entry: RankingEntry;
  metric: RankingMetricKey;
  /** Figure of the first place, to show the distance to it. */
  leader: number;
  /** Figure of the last place: the bar goes from it to the first. */
  last: number;
  Link: UiLinkComponent | "a";
};

export type RankingRowProps = RankingRowOwnProps;
