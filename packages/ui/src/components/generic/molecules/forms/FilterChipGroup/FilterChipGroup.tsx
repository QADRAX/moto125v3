import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { FilterChipGroupProps } from "./FilterChipGroup.type.js";

/** Labeled wrap row of filter chips. */
export function FilterChipGroup({
  label,
  children,
}: FilterChipGroupProps) {
  return (
    <Box>
      {label ? (
        <Text component="div" variant="overline" sx={{ mb: "xs" }} mb="none">
          {label}
        </Text>
      ) : null}
      <Stack direction="row" wrap gap="sm">
        {children}
      </Stack>
    </Box>
  );
}
