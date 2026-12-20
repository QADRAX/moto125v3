import type { LogoBoxOwnProps } from "../LogoBox/LogoBox.type.js";

/** A picture with its name. */
export type ShowcaseSlide = {
  id: string;
  src: string;
  name: string;
  /** Brand logo between both. */
  logo?: Pick<LogoBoxOwnProps, "name" | "src" | "box">;
};

export type ShowcaseColumn = {
  slides: readonly ShowcaseSlide[];
  /** Index of the slide on show. */
  current: number;
};

/** Props for up to four pictures in a row, each with its own gallery. */
export type ShowcaseRowOwnProps = {
  columns: readonly ShowcaseColumn[];
  /** Mark on the line between two columns. */
  mark: string;
  /** The mouse is over the row: a good moment to hold the change. */
  onHoverChange?: (hover: boolean) => void;
};

export type ShowcaseRowProps = ShowcaseRowOwnProps;
