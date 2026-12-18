"use client";

import * as React from "react";

export type DockActionsChromeValue = {
  /** When true, dock action labels collapse (icon-only) — rail would overflow. */
  hideLabels: boolean;
  /**
   * When false, label expand/collapse must not CSS-transition (mount / first
   * compact measure). Defaults true outside StickyDock.
   */
  allowLabelTransition: boolean;
};

const DockActionsChromeContext =
  React.createContext<DockActionsChromeValue>({
    hideLabels: false,
    allowLabelTransition: true,
  });

export function DockActionsChromeProvider({
  hideLabels,
  allowLabelTransition = true,
  children,
}: {
  hideLabels: boolean;
  allowLabelTransition?: boolean;
  children: React.ReactNode;
}) {
  const value = React.useMemo(
    () => ({ hideLabels, allowLabelTransition }),
    [hideLabels, allowLabelTransition],
  );
  return React.createElement(
    DockActionsChromeContext.Provider,
    { value },
    children,
  );
}

/** Ambient dock chrome — defaults to showing labels when no StickyDock provider. */
export function useDockActionsHideLabels(): boolean {
  return React.useContext(DockActionsChromeContext).hideLabels;
}

/** False while StickyDock settles initial compact measure. */
export function useDockActionsAllowLabelTransition(): boolean {
  return React.useContext(DockActionsChromeContext).allowLabelTransition;
}
