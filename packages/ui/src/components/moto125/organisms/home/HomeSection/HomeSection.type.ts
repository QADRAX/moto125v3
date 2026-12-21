import type * as React from "react";

export type HomeSectionOwnProps = {
  title: string;
  /** Short line over the title. */
  kicker?: string;
  /** One sentence under the title. */
  description?: string;
  /** Link to the whole list, at the end of the title row. */
  more?: { href: string; label: string };
  children: React.ReactNode;
};

export type HomeSectionProps = HomeSectionOwnProps;
