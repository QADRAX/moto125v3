import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { CatalogFilterFieldProps } from "./CatalogFilterField.type.js";

/** Labeled row for a single filter dimension inside the overlay panel. */
export function CatalogFilterField({
  label,
  children,
}: CatalogFilterFieldProps) {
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
