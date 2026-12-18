import type * as React from "react";

/** Props for {@link MarkdownLink}: an `<a>` produced by markdown. */
export type MarkdownLinkOwnProps = {
  href?: string;
  /** Host link for internal routes (e.g. Next `Link`). Defaults to `"a"`. */
  linkComponent?: React.ElementType;
};

export type MarkdownLinkProps = MarkdownLinkOwnProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">;
