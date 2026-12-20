import type { RaceResult } from "../../../../../utils/compare/race.js";
import type { CompareMoto } from "../../../../../utils/compare/types.js";

export type CompareRaceOwnProps = {
  /** Anchor id used by the page's section links. */
  id?: string;
  motos: CompareMoto[];
  /** Races to choose from, at least one; also those nobody has run. */
  races: RaceResult[];
};

export type CompareRaceProps = CompareRaceOwnProps;
