import type { UiLinkComponent } from "../../../../../types/link.js";

export type ActiveFilterChipItem = {
  key: string;
  label: string;
  /** Href that removes this filter (URL mode). */
  href?: string;
  /** Interactive remove handler. */
  onRemove?: () => void;
};

export type ActiveFilterChipsProps = {
  items: ActiveFilterChipItem[];
  clearHref?: string;
  onClear?: () => void;
  clearLabel?: string;
  /**
   * `chip` — bordered removable pills (standalone bars).
   * `plain` — text badges without box/radius (chrome strip).
   */
  variant?: "chip" | "plain";
  /** Host link when hrefs are used. Defaults to `"a"`. */
  Link?: UiLinkComponent | "a";
  /** Aria prefix for remove actions. Default: "Remove". */
  removeLabelPrefix?: string;
};
