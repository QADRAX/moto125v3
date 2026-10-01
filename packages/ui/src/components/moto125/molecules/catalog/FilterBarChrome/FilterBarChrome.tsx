"use client";

import type * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";

/** Site header offset — moto125 product chrome only. */
export const MOTO125_FILTER_STICKY_TOP =
  "var(--moto125-header-offset, 3.5rem)" as const;

type FilterBarPanelEmbedded = {
  children: React.ReactNode;
  embedded: true;
  stickyTop?: never;
  "aria-label"?: string;
};

type FilterBarPanelSticky = {
  children: React.ReactNode;
  embedded?: false;
  /** Caller-owned sticky offset (use {@link MOTO125_FILTER_STICKY_TOP}). */
  stickyTop: string;
  "aria-label"?: string;
};

export type FilterBarPanelProps = FilterBarPanelEmbedded | FilterBarPanelSticky;

/** Panel chrome for moto125 catalog filter bars. */
export function FilterBarPanel(props: FilterBarPanelProps) {
  const { children, "aria-label": ariaLabel } = props;

  if (props.embedded) {
    return <Box aria-label={ariaLabel}>{children}</Box>;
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
      style={{ top: props.stickyTop, zIndex: 40 }}
      aria-label={ariaLabel}
    >
      {children}
    </Box>
  );
}

/** Labeled facet row. */
export function FilterField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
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

/** Full-width clear control for filter panels. */
export function FilterClearButton({
  children,
  ...rest
}: React.ComponentProps<typeof Button>) {
  return (
    <Box width="full" height="xs">
      <Button
        variant="outlined"
        color="default"
        size="small"
        fontWeight="medium"
        textTransform="normalCase"
        rounded="none"
        style={{ width: "100%", height: "100%" }}
        {...rest}
      >
        {children}
      </Button>
    </Box>
  );
}
