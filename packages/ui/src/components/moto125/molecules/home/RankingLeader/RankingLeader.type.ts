import type {
  RankingEntry,
  RankingMetricKey,
} from "../../../../../utils/compare/ranking.js";
import type { UiLinkComponent } from "../../../../../types/link.js";

export type RankingLeaderOwnProps = {
  entry: RankingEntry;
  metric: RankingMetricKey;
  /** Cue that the card leads to the test. */
  readTest: string;
  Link: UiLinkComponent | "a";
};

export type RankingLeaderProps = RankingLeaderOwnProps;
