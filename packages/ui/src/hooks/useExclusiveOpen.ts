"use client";

import * as React from "react";
import { MENU_MOTION_MS } from "../components/generic/molecules/navigation/Menu/Menu.constants.js";

export type ExclusiveOpenContextValue = {
  activeId: string | null;
  setActiveId: (id: string | null) => void;
};

const ExclusiveOpenContext =
  React.createContext<ExclusiveOpenContextValue | null>(null);

export type ExclusiveOpenProviderProps = {
  /** Controlled active surface id. */
  activeId?: string | null;
  /** Uncontrolled initial active id. */
  defaultActiveId?: string | null;
  onActiveIdChange?: (id: string | null) => void;
  children: React.ReactNode;
};

/**
 * Coordinates sibling floating surfaces so only one `exclusiveId` is open.
 * Switching A→B closes A first (exit motion), then opens B — no overlap.
 */
export function ExclusiveOpenProvider({
  activeId: activeIdProp,
  defaultActiveId = null,
  onActiveIdChange,
  children,
}: ExclusiveOpenProviderProps) {
  const [uncontrolled, setUncontrolled] = React.useState<string | null>(
    defaultActiveId,
  );
  const isControlled = activeIdProp !== undefined;
  const activeId = isControlled ? (activeIdProp ?? null) : uncontrolled;
  const pendingRef = React.useRef<number | null>(null);

  const onActiveIdChangeRef = React.useRef(onActiveIdChange);
  onActiveIdChangeRef.current = onActiveIdChange;

  React.useEffect(
    () => () => {
      if (pendingRef.current) window.clearTimeout(pendingRef.current);
    },
    [],
  );

  const apply = React.useCallback(
    (id: string | null) => {
      if (!isControlled) setUncontrolled(id);
      onActiveIdChangeRef.current?.(id);
    },
    [isControlled],
  );

  const setActiveId = React.useCallback(
    (id: string | null) => {
      if (pendingRef.current) {
        window.clearTimeout(pendingRef.current);
        pendingRef.current = null;
      }
      // Switch: finish closing the current menu before opening the next.
      if (id != null && activeId != null && id !== activeId) {
        apply(null);
        pendingRef.current = window.setTimeout(() => {
          pendingRef.current = null;
          apply(id);
        }, MENU_MOTION_MS);
        return;
      }
      apply(id);
    },
    [activeId, apply],
  );

  const value = React.useMemo(
    () => ({ activeId, setActiveId }),
    [activeId, setActiveId],
  );

  return React.createElement(
    ExclusiveOpenContext.Provider,
    { value },
    children,
  );
}

export type UseExclusiveOpenResult = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/**
 * Bind a surface to the nearest {@link ExclusiveOpenProvider}.
 * Returns `null` when `id` is omitted or no provider is present.
 */
export function useExclusiveOpen(
  id: string | undefined,
): UseExclusiveOpenResult | null {
  const ctx = React.useContext(ExclusiveOpenContext);
  const setActiveId = ctx?.setActiveId;
  const activeId = ctx?.activeId ?? null;
  const open = Boolean(id && ctx && activeId === id);

  const onOpenChange = React.useCallback(
    (next: boolean) => {
      if (!id || !setActiveId) return;
      if (next) setActiveId(id);
      else if (activeId === id) setActiveId(null);
    },
    [id, setActiveId, activeId],
  );

  if (!id || !ctx) return null;
  return { open, onOpenChange };
}
