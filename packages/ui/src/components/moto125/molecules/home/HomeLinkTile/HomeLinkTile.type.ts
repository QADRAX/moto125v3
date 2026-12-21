import type * as React from "react";
import type { UiLinkComponent } from "../../../../../types/link.js";

export type HomeLinkTileOwnProps = {
  href: string;
  /** Drawing or logo. */
  picture: React.ReactNode;
  /** Omit when the picture already says the name. */
  title?: string;
  caption?: string;
  /** Second line under the caption, such as the lowest price. */
  detail?: string;
  Link: UiLinkComponent;
};

export type HomeLinkTileProps = HomeLinkTileOwnProps;
