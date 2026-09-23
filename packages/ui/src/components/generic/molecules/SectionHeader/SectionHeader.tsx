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
      {...slotProps?.root}
      className={cn(
        "border border-[var(--color-border)] bg-[var(--color-surface)] mb-4",
        classes?.root,
        slotProps?.root?.className,
      )}
    >
      <Box className="flex items-center justify-between gap-3">
        <Title
          level={2}
          {...slotProps?.title}
          className={cn(
            "m-0 font-heading font-bold uppercase tracking-[var(--tracking-wide-1)] text-lg",
            classes?.title,
            slotProps?.title?.className,
          )}
        >
          <Box
            component="span"
            className="inline-block bg-[var(--color-primary)] text-white px-3 py-2"
          >
            {children}
          </Box>
        </Title>
        {action ? (
          <Action
            {...slotProps?.action}
            className={cn(
              "shrink-0 text-xs sm:text-sm font-heading uppercase mr-3",
              classes?.action,
              slotProps?.action?.className,
            )}
          >
            {action}
          </Action>
        ) : null}
      </Box>
    </Root>
  );
}
