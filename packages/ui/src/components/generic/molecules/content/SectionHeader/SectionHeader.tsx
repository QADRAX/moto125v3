import { Box } from "../../../atoms/layout/Box/Box.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { SectionHeaderProps } from "./SectionHeader.type.js";
import { sectionHeaderStyles } from "./SectionHeader.styles.js";

export function SectionHeader({
  slots,
  slotProps,
  action,
  children,
}: SectionHeaderProps) {
  const slot = useSlots(sectionHeaderStyles, { slots, slotProps });

  return (
    <slot.root.Component {...slot.root.props}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "between",
          gap: "sm",
        }}
      >
        <slot.title.Component {...slot.title.props}>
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
        </slot.title.Component>
        {action ? (
          <slot.action.Component {...slot.action.props}>
            {action}
          </slot.action.Component>
        ) : null}
      </Box>
    </slot.root.Component>
  );
}
