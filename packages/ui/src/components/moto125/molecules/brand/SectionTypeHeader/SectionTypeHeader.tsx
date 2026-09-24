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
  className,
  sx,
}: SectionTypeHeaderProps) {
  const m = useUiMessages();

  return (
    <Stack
      direction="row"
      align="center"
      gap="md"
      className={className}
      sx={{ mb: "md", ...sx }}
    >
      <Stack
        aria-hidden
        direction="row"
        align="center"
        justify="center"
        sx={{
          width: "xs",
          height: "lg",
          shrink: 0,
          rounded: "full",
          bg: "surface",
          border: "default",
          shadow: "sm",
        }}
      >
        {icon ? (
          <Image
            src={icon}
            alt=""
            fit="contain"
            sx={{ maxHeight: "sm" }}
            style={{ maxHeight: 36, maxWidth: 36 }}
          />
        ) : (
          <Box aria-hidden sx={{ height: "sm", width: "fit" }} />
        )}
      </Stack>
      <Box sx={{ minWidth: 0 }}>
        <Heading level={3} sx={{ m: "none", leading: "tight" }}>
          {label}
          <Text component="span" sx={{ ml: "sm", opacity: "muted" }}>
            ({count})
          </Text>
        </Heading>
        <Anchor
          href={href}
          sx={{
            mt: "xs",
            display: "inlineBlock",
            fontSize: "xs",
            textTransform: "uppercase",
            tracking: "wide",
            color: "muted",
            transition: "colors",
          }}
        >
          {formatMessage(m.sectionTypeHeader.otherModels, { label })}
        </Anchor>
      </Box>
    </Stack>
  );
}
