"use client";

import * as React from "react";

export type DockActionsChromeValue = {
  /** When true, dock action labels collapse (icon-only) — rail would overflow. */
  hideLabels: boolean;
};

const DockActionsChromeContext =
  React.createContext<DockActionsChromeValue>({ hideLabels: false });

export function DockActionsChromeProvider({
  hideLabels,
  children,
}: {
  hideLabels: boolean;
  children: React.ReactNode;
}) {
  const value = React.useMemo(() => ({ hideLabels }), [hideLabels]);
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
