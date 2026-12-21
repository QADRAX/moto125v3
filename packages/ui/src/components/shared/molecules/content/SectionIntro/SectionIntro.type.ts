import type * as React from "react";

/** Props for the opening of a page section: what it is and where it leads. */
export type SectionIntroOwnProps = {
  title: React.ReactNode;
  /** Short line over the title, in the brand color. */
  kicker?: string;
  /** One sentence under the title. */
  description?: string;
  /** Link to the whole list, at the end of the title row. */
  action?: React.ReactNode;
};

export type SectionIntroProps = SectionIntroOwnProps;
