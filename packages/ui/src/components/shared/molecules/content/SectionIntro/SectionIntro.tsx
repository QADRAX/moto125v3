import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Heading } from "../../../atoms/typography/Heading/Heading.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { SectionIntroProps } from "./SectionIntro.type.js";

/** Kicker, title and one line of context; the link to the rest at its side. */
export function SectionIntro({
  title,
  kicker,
  description,
  action,
}: SectionIntroProps) {
  return (
    <Stack direction="row" wrap align="end" justify="between" gap="md" mb="lg">
      <Stack gap="xs" minWidthZero>
        {kicker ? (
          <Text component="p" variant="label" mb="none">
            {kicker}
          </Text>
        ) : null}
        <Heading level={2} appearance="display">
          {title}
        </Heading>
        {description ? (
          <Text component="p" variant="muted" mb="none">
            {description}
          </Text>
        ) : null}
      </Stack>
      {action}
    </Stack>
  );
}
