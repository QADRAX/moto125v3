"use client";

import * as React from "react";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { TextField } from "../../../atoms/forms/TextField/TextField.js";
import { Button } from "../../../atoms/actions/Button/Button.js";
import { FacetIcon } from "../FacetIcon/FacetIcon.js";

export type FilterSearchChip = {
  key: string;
  label: string;
  iconUrl?: string;
  /** Powertrain value for SVG icon. */
  powertrainValue?: string;
  onRemove?: () => void;
};

export type FilterSearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  chips?: FilterSearchChip[];
  placeholder?: string;
  ariaLabel?: string;
  onClearAll?: () => void;
  clearAllLabel?: string;
};

/**
 * Compact search field with selected-filter chips rendered inside the control.
 */
export function FilterSearchField({
  value,
  onChange,
  onSubmit,
  chips = [],
  placeholder,
  ariaLabel,
  onClearAll,
  clearAllLabel = "Quitar todos",
}: FilterSearchFieldProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  return (
    <Stack
      direction="row"
      wrap
      align="center"
      gap="xs"
      border="default"
      bg="surface"
      p="sm"
      minWidthZero
      width="full"
      style={{ minHeight: "2.5rem" }}
      onClick={() => inputRef.current?.focus()}
    >
      {chips.map((chip) => (
        <Stack
          key={chip.key}
          component="button"
          type="button"
          direction="row"
          align="center"
          gap="xs"
          maxWidth="lg"
          border="default"
          bg="surface2"
          py="xs"
          px="sm"
          shrink={0}
          onClick={(e: React.MouseEvent) => {
            e.stopPropagation();
            chip.onRemove?.();
          }}
          aria-label={`Quitar ${chip.label}`}
        >
          <FacetIcon
            iconUrl={chip.iconUrl}
            powertrainValue={chip.powertrainValue}
            label={chip.label}
            size="sm"
          />
          <Text component="span" variant="meta" weight="medium" truncate minWidthZero mb="none">
            {chip.label}
          </Text>
          <Text
            component="span"
            variant="meta"
            weight="medium"
            opacity="muted"
            ml="xs"
            mb="none"
            aria-hidden
          >
            ×
          </Text>
        </Stack>
      ))}
      <TextField
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            onSubmit?.(value);
          }
          if (e.key === "Backspace" && !value && chips.length) {
            chips[chips.length - 1]?.onRemove?.();
          }
        }}
        placeholder={chips.length ? undefined : placeholder}
        aria-label={ariaLabel ?? placeholder}
        mb="none"
        flex={1}
        minWidth="sm"
        border="none"
        bg="transparent"
        fontSize="sm"
      />
      {(chips.length > 0 || value) && onClearAll ? (
        <Button
          type="button"
          variant="text"
          color="default"
          onClick={(e) => {
            e.stopPropagation();
            onClearAll();
          }}
          fontSize="xs"
          textTransform="normalCase"
          sx={{ shrink: 0, px: "sm", py: "xs" }}
        >
          {clearAllLabel}
        </Button>
      ) : null}
    </Stack>
  );
}
