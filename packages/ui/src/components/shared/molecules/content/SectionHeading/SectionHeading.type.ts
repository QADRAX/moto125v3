import type * as React from "react";

/** Props for a plain section title with its own controls beside it. */
export type SectionHeadingOwnProps = {
  children: React.ReactNode;
  /** Number of items in the section, shown muted after the title. */
  count?: number;
  /** Controls or link that belong to this section only. */
  action?: React.ReactNode;
  /** @default 2 */
  level?: 2 | 3;
};

export type SectionHeadingProps = SectionHeadingOwnProps;
