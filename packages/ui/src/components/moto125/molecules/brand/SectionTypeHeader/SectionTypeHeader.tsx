"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { SectionTypeHeaderProps } from "./SectionTypeHeader.type.js";
import { sectionTypeHeaderStyles } from "./SectionTypeHeader.styles.js";

/** Header for a moto-type group on a brand page. */
export function SectionTypeHeader({
  icon,
  label,
  count,
  href,
  className,
  sx,
  slots,
  slotProps,
}: SectionTypeHeaderProps) {
  const m = useUiMessages();

  const slot = useSlots(sectionTypeHeaderStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      icon: { src: icon ?? "" },
      link: { href },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.iconWrap.Component {...slot.iconWrap.props}>
        {icon ? (
          <slot.icon.Component {...slot.icon.props} />
        ) : (
          <Box aria-hidden sx={{ height: "sm", width: "fit" }} />
        )}
      </slot.iconWrap.Component>
      <slot.content.Component {...slot.content.props}>
        <slot.title.Component {...slot.title.props}>
          {label}
          <slot.count.Component {...slot.count.props}>({count})</slot.count.Component>
        </slot.title.Component>
        <slot.link.Component {...slot.link.props}>
          {formatMessage(m.sectionTypeHeader.otherModels, { label })}
        </slot.link.Component>
      </slot.content.Component>
    </slot.root.Component>
  );
}
