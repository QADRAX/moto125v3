"use client";

import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import type { SectionTypeHeaderProps } from "./SectionTypeHeader.type.js";

/** Header for a moto-type group on a brand page. */
export function SectionTypeHeader({
  icon,
  label,
  count,
  href,
}: SectionTypeHeaderProps) {
  const m = useUiMessages();

  return (
    <Stack direction="row" align="center" gap="md" mb="md">
      <Stack
        aria-hidden
        direction="row"
        align="center"
        justify="center"
        height="lg"
        width="xs"
        shrink={0}
        rounded="full"
        border="default"
        bg="surface"
        shadow="sm"
      >
        {icon ? (
          <Image
            src={icon}
            alt=""
            fit="contain"
            boxMaxHeight="icon"
            boxMaxWidth="icon"
          />
        ) : (
          <Box aria-hidden height="sm" width="fit" />
        )}
      </Stack>
      <Stack gap="xs" minWidthZero>
        <Heading level={3} appearance="section">
          {label}
          <Text component="span" variant="caption" ml="sm">
            ({count})
          </Text>
        </Heading>
        <Anchor href={href} typography="overline" tone="muted">
          {formatMessage(m.sectionTypeHeader.otherModels, { label })}
        </Anchor>
      </Stack>
    </Stack>
  );
}
