"use client";

import * as React from "react";
import { useMinBreakpoint } from "./useMinBreakpoint.js";
import { MENU_MOTION_MS } from "../components/generic/molecules/navigation/Menu/Menu.constants.js";

export type MenuNestingContextValue = {
  /** Currently open submenu id (sibling-exclusive within one Menu). */
  activeSubmenuId: string | null;
  setActiveSubmenuId: (id: string | null) => void;
  /** `true` when viewport is sm+ — cascade flyout; else drill-in. */
  cascade: boolean;
  /** Close the root menu (Escape after drill-in back). */
  closeRoot: () => void;
  /**
   * Close nested submenu first (with exit motion), then run `then`.
   * Used so parent exit does not overlap the child.
   */
  closeNestedThen: (then: () => void) => void;
  /** Register Escape consumer from open submenu (search clear / drill back). */
  setEscapeHandler: (handler: ((e: KeyboardEvent) => boolean) | null) => void;
};

const MenuNestingContext =
  React.createContext<MenuNestingContextValue | null>(null);

export type MenuNestingProviderProps = {
  closeRoot: () => void;
  /** Forward Escape from the root dismissable menu. */
  escapeHandlerRef: React.MutableRefObject<
    ((e: KeyboardEvent) => boolean) | null
  >;
  children: React.ReactNode;
};

export function MenuNestingProvider({
  closeRoot,
  escapeHandlerRef,
  children,
}: MenuNestingProviderProps) {
  const cascade = useMinBreakpoint("sm");
  const [activeSubmenuId, setActiveSubmenuId] = React.useState<string | null>(
    null,
  );
  const cascadeRef = React.useRef(cascade);
  const activeRef = React.useRef(activeSubmenuId);
  activeRef.current = activeSubmenuId;
  const pendingRef = React.useRef<number | null>(null);

  const setEscapeHandler = React.useCallback(
    (handler: ((e: KeyboardEvent) => boolean) | null) => {
      escapeHandlerRef.current = handler;
    },
    [escapeHandlerRef],
  );

  React.useEffect(
    () => () => {
      if (pendingRef.current) window.clearTimeout(pendingRef.current);
    },
    [],
  );

  // Close nested surface when crossing the cascade / drill-in breakpoint.
  React.useEffect(() => {
    if (cascadeRef.current === cascade) return;
    cascadeRef.current = cascade;
    setActiveSubmenuId(null);
    escapeHandlerRef.current = null;
  }, [cascade, escapeHandlerRef]);

  const closeNestedThen = React.useCallback((then: () => void) => {
    if (pendingRef.current) {
      window.clearTimeout(pendingRef.current);
      pendingRef.current = null;
    }
    if (activeRef.current == null) {
      then();
      return;
    }
    setActiveSubmenuId(null);
    escapeHandlerRef.current = null;
    pendingRef.current = window.setTimeout(() => {
      pendingRef.current = null;
      then();
    }, MENU_MOTION_MS);
  }, [escapeHandlerRef]);

  const value = React.useMemo(
    () => ({
      activeSubmenuId,
      setActiveSubmenuId,
      cascade,
      closeRoot,
      closeNestedThen,
      setEscapeHandler,
    }),
    [
      activeSubmenuId,
      cascade,
      closeRoot,
      closeNestedThen,
      setEscapeHandler,
    ],
  );

  return React.createElement(
    MenuNestingContext.Provider,
    { value },
    children,
  );
}

/** Ambient menu nesting — null when rendered outside Menu. */
export function useMenuNesting(): MenuNestingContextValue | null {
  return React.useContext(MenuNestingContext);
}
