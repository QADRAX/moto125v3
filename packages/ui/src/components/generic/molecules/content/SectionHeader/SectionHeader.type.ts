import type * as React from "react";
import type { BoxProps } from "../../../atoms/layout/Box/Box.type.js";
import type { HeadingProps } from "../../../atoms/typography/Heading/Heading.type.js";

/** Slot element overrides for section header regions. */
export type SectionHeaderSlots = {
  root?: React.ElementType;
  title?: React.ElementType;
  action?: React.ElementType;
};

export type SectionHeaderClasses = {
  root?: string;
  title?: string;
  action?: string;
};

/**
 * Props for {@link SectionHeader}: section title row with optional trailing action.
 */
export type SectionHeaderOwnProps = {
  slots?: SectionHeaderSlots;
  slotProps?: {
    root?: BoxProps;
    title?: HeadingProps;
    action?: BoxProps;
  };
  classes?: SectionHeaderClasses;
  /** Trailing control (e.g. “Ver más” link). */
  action?: React.ReactNode;
  /** Section title (rendered as heading). */
  children?: React.ReactNode;
};

export type SectionHeaderProps = SectionHeaderOwnProps;
