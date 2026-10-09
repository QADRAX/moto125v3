import type * as React from "react";
import type { StickyDockPlacement } from "../../../../generic/molecules/layout/StickyDock/StickyDock.type.js";

/** Serializable payload registered by {@link BrowseLayout} into the site chrome layer. */
export type BrowseChromePayload = {
  /** Stable key — when it changes, chrome content crossfades. */
  contentKey: string;
  stickyTop?: string;
  placement?: StickyDockPlacement;
  visible?: boolean;
  leading?: React.ReactNode;
  actions?: React.ReactNode;
  toolbar?: React.ReactNode;
  search?: React.ReactNode;
  summary?: React.ReactNode;
  pagination?: React.ReactNode;
  /**
   * Full bottom ActionDock element (detail pages). When set, BrowseChromeBottom
   * renders it instead of PaginationDock.
   */
  bottom?: React.ReactElement<{
    visible?: boolean;
    contentVisible?: boolean;
  }> | null;
};

export type BrowseChromeContextValue = {
  /** Push / update dock payload (crossfades when `contentKey` changes). */
  register: (payload: BrowseChromePayload) => void;
  /** Claim chrome ownership for a mounted BrowseLayout. */
  retain: () => void;
  /** Release ownership — exits only when no owners remain. */
  release: () => void;
  /** @deprecated Prefer {@link BrowseChromeContextValue.release}. */
  unregister: () => void;
  /** True when a site-level outlet will paint the docks. */
  active: boolean;
};
