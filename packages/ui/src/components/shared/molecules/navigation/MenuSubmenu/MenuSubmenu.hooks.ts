import * as React from "react";
import { formatMessage } from "../../../../../messages/merge.js";
import { useMenuNesting } from "../../../../../hooks/useMenuNesting.js";
import { usePresence } from "../../../../../hooks/usePresence.js";
import {
  filterSelectOptions,
  normalizeSelectValue,
  toggleSelectValue,
} from "../../forms/Select/Select.utils.js";
import { MENU_MOTION_MS } from "../Menu/Menu.constants.js";
import {
  MENU_SUBMENU_DEFAULT_BACK,
  MENU_SUBMENU_DEFAULT_EMPTY,
  MENU_SUBMENU_DEFAULT_SEARCH_EMPTY,
  MENU_SUBMENU_DEFAULT_SEARCH_PLACEHOLDER,
  MENU_SUBMENU_DEFAULT_SELECTED_COUNT,
} from "./MenuSubmenu.constants.js";
import type { MenuSubmenuOwnProps } from "./MenuSubmenu.type.js";

const FLYOUT_WIDTH_PX = 208;
const FLYOUT_GAP_PX = 4;
const VIEWPORT_PAD_PX = 8;

export type MenuSubmenuAnchor = {
  top: number;
  left: number;
};

export function useMenuSubmenuState({
  label,
  options,
  value,
  onChange,
  multiple = false,
  searchable = false,
  labels,
  flyoutPlacement = "left",
  id,
}: MenuSubmenuOwnProps) {
  const nesting = useMenuNesting();
  const submenuId = id ?? label;
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const [query, setQuery] = React.useState("");
  const [resolvedFlyout, setResolvedFlyout] = React.useState(flyoutPlacement);
  const [anchor, setAnchor] = React.useState<MenuSubmenuAnchor | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const queryRef = React.useRef(query);
  queryRef.current = query;

  const open = nesting?.activeSubmenuId === submenuId;
  const cascade = nesting?.cascade ?? true;

  const openSubmenu = () => {
    nesting?.setActiveSubmenuId(submenuId);
  };

  const closeSubmenu = () => {
    setQuery("");
    setAnchor(null);
    if (nesting?.activeSubmenuId === submenuId) {
      nesting.setActiveSubmenuId(null);
    }
  };

  const toggleSubmenu = () => {
    if (open) closeSubmenu();
    else openSubmenu();
  };

  React.useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    if (!searchable) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(t);
  }, [open, searchable]);

  // Cascade: park the flyout beside the parent menu surface (no overlap).
  React.useLayoutEffect(() => {
    if (!open || !cascade) {
      setResolvedFlyout(flyoutPlacement);
      if (!open) setAnchor(null);
      return;
    }

    const measure = () => {
      const el = rootRef.current;
      if (!el) return;
      const row = el.getBoundingClientRect();
      const parentSurface =
        el.closest<HTMLElement>('[role="menu"][data-menu-axis="y"]') ??
        el.closest<HTMLElement>('[role="menu"]');
      const parent = parentSurface?.getBoundingClientRect() ?? row;
      const vw = document.documentElement.clientWidth;
      let side = flyoutPlacement;
      if (
        flyoutPlacement === "left" &&
        parent.left < FLYOUT_WIDTH_PX + VIEWPORT_PAD_PX + FLYOUT_GAP_PX
      ) {
        side = "right";
      } else if (
        flyoutPlacement === "right" &&
        parent.right + FLYOUT_WIDTH_PX + FLYOUT_GAP_PX > vw - VIEWPORT_PAD_PX
      ) {
        side = "left";
      }
      setResolvedFlyout(side);
      setAnchor({
        top: Math.max(VIEWPORT_PAD_PX, row.top),
        left:
          side === "left"
            ? Math.max(
                VIEWPORT_PAD_PX,
                parent.left - FLYOUT_WIDTH_PX - FLYOUT_GAP_PX,
              )
            : Math.min(
                vw - FLYOUT_WIDTH_PX - VIEWPORT_PAD_PX,
                parent.right + FLYOUT_GAP_PX,
              ),
      });
    };

    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [open, cascade, flyoutPlacement]);

  React.useEffect(() => {
    if (!open || !nesting) return;
    nesting.setEscapeHandler((e) => {
      if (searchable && queryRef.current.trim()) {
        e.preventDefault();
        setQuery("");
        inputRef.current?.focus();
        return true;
      }
      if (!cascade) {
        e.preventDefault();
        closeSubmenu();
        return true;
      }
      return false;
    });
    return () => {
      nesting.setEscapeHandler(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional
  }, [open, nesting, searchable, cascade, submenuId]);

  const selectedValues = normalizeSelectValue(value, multiple);
  const selectedSet = new Set(selectedValues);
  const count = selectedValues.length;
  const visible = filterSelectOptions(options, query, searchable);

  const pick = (optionValue: string) => {
    onChange(toggleSelectValue(selectedValues, optionValue, multiple));
    if (!multiple) closeSubmenu();
  };

  const backLabel = labels?.back ?? MENU_SUBMENU_DEFAULT_BACK;
  const searchPlaceholder =
    labels?.searchPlaceholder ?? MENU_SUBMENU_DEFAULT_SEARCH_PLACEHOLDER;
  const searchEmpty =
    labels?.searchEmpty ?? MENU_SUBMENU_DEFAULT_SEARCH_EMPTY;
  const empty = labels?.empty ?? MENU_SUBMENU_DEFAULT_EMPTY;
  const selectedCountTpl =
    labels?.selectedCount ?? MENU_SUBMENU_DEFAULT_SELECTED_COUNT;
  const countLabel =
    count > 0 ? formatMessage(selectedCountTpl, { count }) : undefined;

  /** Parent Menu surface — drill-in covers portal here (full sheet, not the row). */
  const [surfaceHost, setSurfaceHost] = React.useState<HTMLElement | null>(
    null,
  );
  React.useLayoutEffect(() => {
    if (!open || cascade) {
      setSurfaceHost(null);
      return;
    }
    setSurfaceHost(
      rootRef.current?.closest<HTMLElement>("[data-menu-surface]") ?? null,
    );
  }, [open, cascade]);

  const ready =
    open && (cascade ? anchor != null : surfaceHost != null);
  const presence = usePresence(ready, MENU_MOTION_MS);
  const frozenAnchorRef = React.useRef(anchor);
  if (anchor) frozenAnchorRef.current = anchor;
  const displayAnchor =
    anchor ?? (presence.mounted ? frozenAnchorRef.current : null);

  return {
    label,
    submenuId,
    open,
    cascade,
    flyoutPlacement: resolvedFlyout,
    anchor: displayAnchor,
    surfaceHost,
    presence,
    rootRef,
    searchable,
    multiple,
    query,
    setQuery,
    inputRef,
    selectedSet,
    count,
    countLabel,
    visible,
    options,
    pick,
    toggleSubmenu,
    closeSubmenu,
    backLabel,
    searchPlaceholder,
    searchEmpty,
    empty,
  };
}
