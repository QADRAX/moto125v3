import * as React from "react";
import type { SearchDialogOwnProps } from "./SearchDialog.type.js";

export function useSearchDialogState({
  open,
  onOpenChange,
  onSubmit,
  shortcutKey = "/",
  value,
  defaultValue = "",
  onValueChange,
}: Pick<
  SearchDialogOwnProps,
  | "open"
  | "onOpenChange"
  | "onSubmit"
  | "shortcutKey"
  | "value"
  | "defaultValue"
  | "onValueChange"
>) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const controlled = value !== undefined;
  const query = controlled ? value : uncontrolled;
  const setQuery = (next: string) => {
    if (!controlled) setUncontrolled(next);
    onValueChange?.(next);
  };
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => inputRef.current?.focus(), 0);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, onOpenChange]);

  React.useEffect(() => {
    if (shortcutKey == null) return;
    const onGlobalShortcut = (e: KeyboardEvent) => {
      if (e.key !== shortcutKey) return;
      const el = document.activeElement;
      const tag = (el?.tagName || "").toLowerCase();
      const isEditable =
        tag === "input" ||
        tag === "textarea" ||
        (el as HTMLElement)?.isContentEditable;
      if (!isEditable) {
        e.preventDefault();
        onOpenChange(true);
      }
    };
    window.addEventListener("keydown", onGlobalShortcut);
    return () => window.removeEventListener("keydown", onGlobalShortcut);
  }, [shortcutKey, onOpenChange]);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const term = query.trim();
    onOpenChange(false);
    if (!term) return;
    onSubmit(term);
  };

  return { query, setQuery, inputRef, submit };
}
