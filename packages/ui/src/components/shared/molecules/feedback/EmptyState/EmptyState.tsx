import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { EmptyStateProps } from "./EmptyState.type.js";

/** Centered message with an optional next step. Sealed: one fixed layout. */
export function EmptyState({
  title,
  description,
  icon,
  action,
  role,
}: EmptyStateProps) {
  return (
    <Stack align="center" gap="sm" px="md" py="xl" role={role}>
      {icon ? (
        <Box color="muted" aria-hidden="true">
          {icon}
        </Box>
      ) : null}
      <Text
        variant="body"
        tone="heading"
        weight="bold"
        textAlign="center"
        mb="none"
      >
        {title}
      </Text>
      {description ? (
        <Text variant="caption" textAlign="center" maxWidth="md" mb="none">
          {description}
        </Text>
      ) : null}
      {action ? <Box pt="sm">{action}</Box> : null}
    </Stack>
  );
}
