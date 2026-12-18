import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import type { ProsConsHeadingProps } from "./ProsConsHeading.type.js";

/** Pros / cons column heading: round ✓ / ✕ badge + label. */
export function ProsConsHeading({ kind, label }: ProsConsHeadingProps) {
  return (
    <Stack direction="row" align="center" gap="sm">
      <Stack
        component="span"
        direction="row"
        align="center"
        justify="center"
        gap="none"
        height="2xs"
        width="2xs"
        rounded="full"
        bg={kind === "pro" ? "success" : "danger"}
        aria-hidden
      >
        <Text component="span" variant="caption" tone="white" weight="bold">
          {kind === "pro" ? "✓" : "✕"}
        </Text>
      </Stack>
      <Text
        component="span"
        variant="body"
        tone="heading"
        mb="none"
        weight="semibold"
      >
        {label}
      </Text>
    </Stack>
  );
}
