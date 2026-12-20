"use client";

import * as React from "react";
import { Spinner } from "../../../atoms/feedback/Spinner/Spinner.js";
import { CloseIcon } from "../../../atoms/icons/CloseIcon.js";
import { SearchIcon } from "../../../atoms/icons/SearchIcon.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { searchFieldStyles } from "./SearchField.styles.js";
import { hideKeyboard } from "./SearchField.utils.js";
import type { SearchFieldProps } from "./SearchField.type.js";

/** 48px search box: icon, text, spinner while pending and a clear button. */
export function SearchField({
  value,
  onValueChange,
  labels,
  pending = false,
  live = false,
  name = "q",
  id,
  inputRef,
  disabled,
  slots,
  slotProps,
}: SearchFieldProps) {
  const ownRef = React.useRef<HTMLInputElement>(null);
  const ref = inputRef ?? ownRef;
  const slot = useSlots(searchFieldStyles, {
    slots,
    slotProps,
    extras: {
      field: {
        ...(live ? { density: "touch" as const, onKeyDown: hideKeyboard } : {}),
        ref,
        id,
        name,
        value,
        disabled,
        placeholder: labels.placeholder,
        "aria-label": labels.field,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
          onValueChange(e.target.value),
      },
      clear: {
        "aria-label": labels.clear,
        onClick: () => {
          onValueChange("");
          ref.current?.focus();
        },
      },
    },
  });

  return (
    <slot.field.Component
      {...slot.field.props}
      startAdornment={pending ? <Spinner /> : <SearchIcon />}
      endAdornment={
        value && !disabled ? (
          <slot.clear.Component {...slot.clear.props}>
            <CloseIcon size={16} />
          </slot.clear.Component>
        ) : null
      }
    />
  );
}
