import type * as React from "react";
import type { BoxProps } from "../../atoms/Box/Box.type.js";
import type { HeadingProps } from "../../atoms/Heading/Heading.type.js";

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

export type SectionHeaderOwnProps = {
  slots?: SectionHeaderSlots;
  slotProps?: {
    root?: BoxProps;
    title?: HeadingProps;
    action?: BoxProps;
  };
  classes?: SectionHeaderClasses;
  /** Optional action slot content */
  action?: React.ReactNode;
  children?: React.ReactNode;
};

export type SectionHeaderProps = SectionHeaderOwnProps;
