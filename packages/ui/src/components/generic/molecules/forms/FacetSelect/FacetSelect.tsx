import type * as React from "react";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { Box } from "../../../atoms/layout/Box/Box.js";
import type { FacetOption } from "../../../../../utils/catalog/types.js";

export type FacetSelectProps = {
  label: string;
  name: string;
  options: FacetOption[];
  value?: string;
  /** Placeholder / “all” option label. */
  allLabel?: string;
  /** When provided with form GET, native submit works; else onChange. */
  onChange?: (value: string) => void;
};

/** Native select for a single-value facet (GET forms or controlled). */
export function FacetSelect({
  label,
  name,
  options,
  value = "",
  allLabel = "Todas",
  onChange,
}: FacetSelectProps) {
  return (
    <Stack component="label" gap="xs" display="inlineFlex">
      <Text component="span" variant="overline" weight="medium">
        {label}
      </Text>
      <Box
        component="select"
        name={name}
        value={value}
        rounded="md"
        border="default"
        bg="surface"
        px="sm"
        py="xs"
        color="heading"
        fontSize="sm"
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
          onChange?.(e.target.value)
        }
      >
        <option value="">{allLabel}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={o.count === 0}>
            {o.label} ({o.count})
          </option>
        ))}
      </Box>
    </Stack>
  );
}
