"use client";

import type * as React from "react";
import { SearchIcon } from "../../../atoms/icons/SearchIcon.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { useSearchDialogState } from "./SearchDialog.hooks.js";
import { searchDialogStyles } from "./SearchDialog.styles.js";
import type { SearchDialogProps } from "./SearchDialog.type.js";

/**
 * Open search dialog: overlay + form + optional `/` shortcut. No Context.
 */
export function SearchDialog({
  open,
  onOpenChange,
  onSubmit,
  labels,
  shortcutKey = "/",
  id = "search-dialog",
  value,
  defaultValue,
  onValueChange,
  slots,
  slotProps,
}: SearchDialogProps) {
  const state = useSearchDialogState({
    open,
    onOpenChange,
    onSubmit,
    shortcutKey,
    value,
    defaultValue,
    onValueChange,
  });
  const slot = useSlots(searchDialogStyles, {
    slots,
    slotProps,
    extras: {
      overlay: {
        open,
        onClose: () => onOpenChange(false),
      },
      dialog: {
        id,
        open,
        "aria-label": labels.dialog,
      },
      form: {
        onSubmit: state.submit,
      },
      field: {
        ref: state.inputRef,
        placeholder: labels.placeholder,
        value: state.query,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
          state.setQuery(e.target.value),
        "aria-label": labels.field,
        endAdornment: <SearchIcon />,
      },
      close: {
        onClick: () => onOpenChange(false),
        "aria-label": labels.close,
      },
    },
  });

  if (!open) return null;

  return (
    <>
      <slot.overlay.Component {...slot.overlay.props} />
      <slot.dialog.Component {...slot.dialog.props}>
        <slot.form.Component {...slot.form.props}>
          <slot.row.Component {...slot.row.props}>
            <slot.field.Component {...slot.field.props} />
            <slot.submit.Component {...slot.submit.props}>
              {labels.submit}
            </slot.submit.Component>
            <slot.close.Component {...slot.close.props}>
              {labels.close}
            </slot.close.Component>
          </slot.row.Component>
        </slot.form.Component>
      </slot.dialog.Component>
    </>
  );
}
