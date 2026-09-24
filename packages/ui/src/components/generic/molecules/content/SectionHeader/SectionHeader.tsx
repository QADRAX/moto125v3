import * as React from "react";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Heading } from "../../../atoms/typography/Heading/Heading.js";
import { cn } from "../../../../../utils/cn.js";
import type { SectionHeaderProps } from "./SectionHeader.type.js";

export function SectionHeader({
  slots,
  slotProps,
  classes,
  action,
  children,
}: SectionHeaderProps) {
  const Root = slots?.root ?? Box;
  const Title = slots?.title ?? Heading;
  const Action = slots?.action ?? Box;

  return (
    <Root
      sx={{ border: "default", bg: "surface", mb: "md" }}
      {...slotProps?.root}
      className={cn(classes?.root, slotProps?.root?.className)}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "between",
          gap: "sm",
        }}
      >
        <Title
          level={2}
          sx={{ m: "none", fontSize: "lg", fontWeight: "bold", textTransform: "uppercase" }}
          {...slotProps?.title}
          className={cn(classes?.title, slotProps?.title?.className)}
        >
          <Box
            component="span"
            sx={{
              display: "inlineBlock",
              bg: "primary",
              color: "white",
              px: "sm",
              py: "sm",
            }}
          >
            {children}
          </Box>
        </Title>
        {action ? (
          <Action
            sx={{
              shrink: 0,
              fontSize: "xs",
              font: "heading",
              textTransform: "uppercase",
            }}
            style={{ marginRight: 12 }}
            {...slotProps?.action}
            className={cn(classes?.action, slotProps?.action?.className)}
          >
            {action}
          </Action>
        ) : null}
      </Box>
    </Root>
  );
}
