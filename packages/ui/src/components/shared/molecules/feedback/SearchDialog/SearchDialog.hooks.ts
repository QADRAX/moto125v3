import * as React from "react";
import { isModalLayerOpen } from "../../../../../hooks/useModalLayer.js";
import type { SearchDialogOwnProps } from "./SearchDialog.type.js";
import {
  isEditableElement,
  moveActiveIndex,
  searchOptionId,
} from "./SearchDialog.utils.js";

/** Global shortcuts. Quiet while another modal is open. */
export function useSearchShortcut({
  shortcutKey,
  shortcutModKey,
  onOpen,
}: {
  shortcutKey: string | null;
  shortcutModKey: string | null;
  onOpen: () => void;
}) {
  const onOpenRef = React.useRef(onOpen);
  React.useEffect(() => {
    onOpenRef.current = onOpen;
  });

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const withMod = (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey;
      const modMatch =
        shortcutModKey != null &&
        withMod &&
        e.key.toLowerCase() === shortcutModKey;
      const plainMatch =
        shortcutKey != null &&
        e.key === shortcutKey &&
        !e.ctrlKey &&
        !e.metaKey &&
        !isEditableElement(document.activeElement);
      if (e.defaultPrevented || !(modMatch || plainMatch)) return;
      if (modMatch) e.preventDefault();
      if (isModalLayerOpen()) return;
      e.preventDefault();
      onOpenRef.current();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [shortcutKey, shortcutModKey]);
}

/** Combobox keyboard: arrows move the highlight, Enter opens or submits. */
export function useSearchCombobox({
  id,
  open,
  query,
  optionCount,
  activeIndex,
  onActiveIndexChange,
  onOptionSelect,
  onSubmit,
}: Required<
  Pick<
    SearchDialogOwnProps,
    "id" | "open" | "query" | "optionCount" | "activeIndex" | "onSubmit"
  >
> &
  Pick<SearchDialogOwnProps, "onActiveIndexChange" | "onOptionSelect">) {
  const activeId =
    activeIndex >= 0 && activeIndex < optionCount
      ? searchOptionId(id, activeIndex)
      : undefined;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const next = moveActiveIndex(
      activeIndex,
      e.key === "ArrowDown" ? 1 : -1,
      optionCount,
    );
    onActiveIndexChange?.(next);
    if (next >= 0) {
      document
        .getElementById(searchOptionId(id, next))
        ?.scrollIntoView?.({ block: "nearest" });
    }
  };

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!open) return;
    if (activeId) {
      onOptionSelect?.(activeIndex);
      return;
    }
    const term = query.trim();
    if (term) onSubmit(term);
  };

  return { activeId, onKeyDown, onFormSubmit };
}
