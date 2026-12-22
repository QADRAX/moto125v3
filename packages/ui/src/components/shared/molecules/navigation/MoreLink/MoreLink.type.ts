import type * as React from "react";

/** Props for {@link MoreLink}: link to the whole list a section shows a part of. */
export type MoreLinkOwnProps = {
  href: string;
  label: string;
  /** Host link (Next `Link`); a plain anchor by default. */
  Link?: React.ElementType;
};

export type MoreLinkProps = MoreLinkOwnProps;
