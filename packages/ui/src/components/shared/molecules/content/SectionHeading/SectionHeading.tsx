import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Heading } from "../../../atoms/typography/Heading/Heading.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { SectionHeadingProps } from "./SectionHeading.type.js";

/** Plain section title; `action` holds the controls of that section. */
export function SectionHeading({
  children,
  count,
  action,
  level = 2,
}: SectionHeadingProps) {
  return (
    <Stack
      direction="row"
      align="center"
      justify="between"
      gap="sm"
      wrap
      mb="md"
    >
      <Stack direction="row" align="center" gap="sm" minWidthZero>
        <Heading
          level={level}
          appearance={level === 2 ? "sectionTitle" : "subsection"}
        >
          {children}
        </Heading>
        {count != null ? (
          <Text component="span" variant="caption" mb="none">
            {count}
          </Text>
        ) : null}
      </Stack>
      {action}
    </Stack>
  );
}
