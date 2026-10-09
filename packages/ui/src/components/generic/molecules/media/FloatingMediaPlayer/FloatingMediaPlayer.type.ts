import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { FloatingMediaPlayerSlotMap } from "./FloatingMediaPlayer.styles.js";

export type FloatingMediaPlayerMode =
  | "docked"
  | "expanded"
  | "floating"
  | "dismissed";

export type FloatingMediaPlayerLabels = {
  close: string;
  drag: string;
  resize: string;
};

export type FloatingMediaPlayerOwnProps = {
  /** Media surface (e.g. YouTubeEmbed). */
  media: React.ReactNode;
  labels: FloatingMediaPlayerLabels;
  mode?: FloatingMediaPlayerMode;
  defaultMode?: Exclude<FloatingMediaPlayerMode, "dismissed">;
  onModeChange?: (mode: FloatingMediaPlayerMode) => void;
  /**
   * sessionStorage key for position/size persistence.
   * Omit to keep state ephemeral.
   */
  storageKey?: string;
};

export type FloatingMediaPlayerProps = FloatingMediaPlayerOwnProps &
  SlotableComponentProps<FloatingMediaPlayerSlotMap>;
