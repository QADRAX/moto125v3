import { Badge } from "../../../atoms/feedback/Badge/Badge.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { BadgeLinkProps } from "./BadgeLink.type.js";
import { badgeLinkStyles } from "./BadgeLink.styles.js";

export function BadgeLink({
  href,
  children,
  variant,
  color,
  className,
  slots,
  slotProps,
}: BadgeLinkProps) {
  const slot = useSlots(badgeLinkStyles, {
    slots,
    slotProps,
    extras: { link: { className } },
  });

  return (
    <slot.link.Component href={href} {...slot.link.props}>
      <Badge variant={variant} color={color}>
        {children}
      </Badge>
    </slot.link.Component>
  );
}
