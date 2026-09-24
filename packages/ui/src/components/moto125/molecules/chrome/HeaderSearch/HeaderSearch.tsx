"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { SearchIcon } from "../../../../generic/atoms/icons/SearchIcon.js";
import { VisuallyHidden } from "../../../../generic/atoms/typography/VisuallyHidden/VisuallyHidden.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { HeaderSearchProps } from "./HeaderSearch.type.js";
import { headerSearchStyles } from "./HeaderSearch.styles.js";

export function HeaderSearch({
  onSearch,
  placeholder,
  className,
  slots,
  slotProps,
}: HeaderSearchProps) {
  const m = useUiMessages();
  const resolvedPlaceholder = placeholder ?? m.search.placeholder;
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => inputRef.current?.focus(), 0);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open]);

  React.useEffect(() => {
    const onGlobalSlash = (e: KeyboardEvent) => {
      if (e.key !== "/") return;
      const el = document.activeElement;
      const tag = (el?.tagName || "").toLowerCase();
      const isEditable =
        tag === "input" ||
        tag === "textarea" ||
        (el as HTMLElement)?.isContentEditable;
      if (!isEditable) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onGlobalSlash);
    return () => window.removeEventListener("keydown", onGlobalSlash);
  }, []);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const term = q.trim();
    setOpen(false);
    if (!term) return;
    onSearch?.(term);
  };

  const slot = useSlots(headerSearchStyles, {
    slots,
    slotProps,
    className,
    extras: {
      trigger: {
        "aria-expanded": open,
        onClick: () => setOpen(true),
      },
      dialog: open
        ? { id: "header-search-dialog", open: true, "aria-label": m.search.submit }
        : undefined,
      field: {
        ref: inputRef,
        placeholder: resolvedPlaceholder,
        value: q,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => setQ(e.target.value),
        "aria-label": m.search.submit,
        endAdornment: <SearchIcon />,
      },
      submit: { children: m.search.submit },
      cancel: {
        onClick: () => setOpen(false),
        "aria-label": m.common.close,
        children: m.common.close,
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.trigger.Component {...slot.trigger.props}>
        <SearchIcon />
        <VisuallyHidden>{m.chrome.search}</VisuallyHidden>
      </slot.trigger.Component>

      {open ? (
        <>
          <slot.backdrop.Component
            {...slot.backdrop.props}
            open
            onClose={() => setOpen(false)}
            aria-hidden="true"
          />
          <slot.dialog.Component {...slot.dialog.props}>
            <Box
              component="form"
              onSubmit={submit}
              sx={{ display: "flex", alignItems: "center", gap: "sm" }}
            >
              <slot.field.Component {...slot.field.props} />
              <slot.submit.Component {...slot.submit.props} />
              <slot.cancel.Component {...slot.cancel.props} />
            </Box>
          </slot.dialog.Component>
        </>
      ) : null}
    </slot.root.Component>
  );
}
