import type * as React from "react";
import type { SilhouetteOwnProps } from "../../media/Silhouette/Silhouette.type.js";

/** Props for one race lane: who runs, the track and the result. */
export type RaceTrackOwnProps = {
  /** 0 = start, 1 = finish. Omit to leave the lane empty. */
  position?: number;
  runner?: Pick<SilhouetteOwnProps, "src" | "crop" | "sourceSize">;
  highlight?: boolean;
  label?: React.ReactNode;
  /** Instrument beside the track, such as a SpeedGauge. */
  gauge?: React.ReactNode;
  result?: React.ReactNode;
};

export type RaceTrackProps = RaceTrackOwnProps;
