"use client";

import * as React from "react";
import { PaginationDock } from "../../../../shared/molecules/navigation/PaginationDock/PaginationDock.js";
import { useChromeOutletState } from "../BrowseChrome/BrowseChrome.hooks.js";

/**
 * Sticky bottom dock — last child of `<Main>` (before site footer).
 * ActionDock (`bottom`) wins over PaginationDock when both are registered.
 */
export function BrowseChromeBottom() {
  const { display, shellOpen, contentOpen, shellMounted } =
    useChromeOutletState();

  if (!shellMounted || display == null) return null;

  if (display.bottom != null) {
    return React.cloneElement(display.bottom, {
      visible: shellOpen,
      contentVisible: contentOpen,
    });
  }

  const hasPagination = display.summary != null || display.pagination != null;

  return hasPagination ? (
    <PaginationDock
      summary={display.summary}
      visible={shellOpen}
      contentVisible={contentOpen}
    >
      {display.pagination}
    </PaginationDock>
  ) : null;
}
