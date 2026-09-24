import * as React from "react";
import { Box } from "../../atoms/Box/Box.js";
import { Heading } from "../../atoms/Heading/Heading.js";
import { cn } from "../../../../utils/cn.js";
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
      variant="sectionHeaderRoot"
      {...slotProps?.root}
      className={cn(classes?.root, slotProps?.root?.className)}
    >
      <Box variant="sectionHeaderRow">
        <Title
          level={2}
          context="sectionHeader"
          {...slotProps?.title}
          className={cn(classes?.title, slotProps?.title?.className)}
        >
          <Box component="span" variant="sectionHeaderTitle">
            {children}
          </Box>
        </Title>
        {action ? (
          <Action
            variant="sectionHeaderAction"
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
