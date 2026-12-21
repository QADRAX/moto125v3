import type * as React from "react";

/** Props for a small brand-colored seal that is a link. */
export type StampLinkOwnProps = {
  href: string;
  /** Short word, always shown. */
  label: string;
  /** Rest of the seal, shown when its container is wide enough. */
  detail?: string;
  /** Accessible name and tooltip, starting with what the seal shows. */
  ariaLabel: string;
  /** Host link; `a` by default. */
  component?: React.ElementType;
};

export type StampLinkProps = StampLinkOwnProps;
