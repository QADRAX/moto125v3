"use client";

import { StickyDock } from "../../../../shared/molecules/layout/StickyDock/StickyDock.js";
import { useChromeOutletState } from "../BrowseChrome/BrowseChrome.hooks.js";

/**
 * Sticky top dock — first child of `<Main>`.
 * Shell motion via `visible`; action crossfade via `contentVisible` (inner).
 */
export function BrowseChromeTop() {
  const { display, shellOpen, contentOpen, shellMounted } =
    useChromeOutletState();

  return shellMounted && display != null ? (
    <StickyDock
      stickyTop={display.stickyTop}
      placement={display.placement}
      visible={shellOpen}
      contentVisible={contentOpen}
      leading={display.leading}
      actions={display.actions}
      toolbar={display.toolbar}
      search={display.search}
    />
  ) : null;
}
