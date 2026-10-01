"use client";

import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { FilterFieldProps } from "./FilterField.type.js";

/** Labeled facet row. */
export function FilterField({ label, children }: FilterFieldProps) {
  return (
    <Stack gap="xs">
      <Text component="span" variant="micro" mb="none" opacity="muted">
        {label}
      </Text>
      <Stack direction="row" wrap gap="xs" align="center">
        {children}
      </Stack>
    </Stack>
  );
}
