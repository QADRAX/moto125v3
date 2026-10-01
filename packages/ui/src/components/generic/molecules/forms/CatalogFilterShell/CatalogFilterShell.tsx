import * as React from "react";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { MenuTrigger } from "../../../atoms/navigation/MenuTrigger/MenuTrigger.js";
import { Button } from "../../../atoms/actions/Button/Button.js";
import type { MenuTriggerProps } from "../../../atoms/navigation/MenuTrigger/MenuTrigger.type.js";

const DEFAULT_STICKY_TOP = "var(--moto125-header-offset, 3.5rem)";

export type CatalogFilterShellProps = {
  children: React.ReactNode;
  /** Skip elevated sticky chrome (used inside CatalogBrowseLayout). */
  embedded?: boolean;
  stickyTop?: string;
  "aria-label"?: string;
};

/** Elevated sticky shell for standalone catalog filter bars. */
export function CatalogFilterShell({
  children,
  embedded = false,
  stickyTop = DEFAULT_STICKY_TOP,
  "aria-label": ariaLabel,
}: CatalogFilterShellProps) {
  if (embedded) {
    return (
      <Box aria-label={ariaLabel} component="div">
        {children}
      </Box>
    );
  }

  return (
    <Box
      mb="md"
      position="sticky"
      border="default"
      rounded="none"
      bg="surface"
      p="sm"
      shadow="md"
      style={{ top: stickyTop, zIndex: 40 }}
      aria-label={ariaLabel}
    >
      {children}
    </Box>
  );
}

/** Square availability / facet quick filter (button or link host). */
export function CatalogFilterToggle(
  props: MenuTriggerProps<React.ElementType>,
) {
  const { layout = "fullCenter", ...rest } = props;
  return <MenuTrigger layout={layout} {...rest} />;
}

/** Full-width clear-filters control for the overlay panel. */
export function CatalogFilterClear({
  children,
  ...rest
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      variant="outlined"
      color="default"
      size="small"
      fontWeight="medium"
      textTransform="normalCase"
      rounded="none"
      sx={{ width: "full", height: "xs" }}
      {...rest}
    >
      {children}
    </Button>
  );
}

/** Labeled row for a single filter dimension inside the overlay panel. */
export function CatalogFilterField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Stack gap="xs">
      <Text component="span" variant="micro" mb="none" sx={{ opacity: "muted" }}>
        {label}
      </Text>
      <Stack direction="row" wrap gap="xs" align="center">
        {children}
      </Stack>
    </Stack>
  );
}
