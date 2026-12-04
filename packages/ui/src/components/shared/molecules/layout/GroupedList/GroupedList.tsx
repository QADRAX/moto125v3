import { useSlots } from "../../../../../types/useSlots.js";
import { GroupLabel } from "../GroupLabel/GroupLabel.js";
import { groupedListStyles } from "./GroupedList.styles.js";
import type { GroupedListProps } from "./GroupedList.type.js";

/**
 * Stack of groups with a shared left rail; each body is a {@link List}.
 * Items are passed already rendered via `groups[].children`.
 */
export function GroupedList({
  groups,
  gap = "xl",
  listGap = "sm",
  slots,
  slotProps,
}: GroupedListProps) {
  const slot = useSlots(groupedListStyles, {
    slots,
    slotProps,
    extras: {
      root: { gap },
      list: { gap: listGap },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      {groups.map((group) => (
        <slot.group.Component
          {...slot.group.props}
          key={group.id}
          id={group.id}
        >
          <slot.rail.Component {...slot.rail.props} />
          <slot.content.Component {...slot.content.props}>
            <GroupLabel
              label={group.label}
              count={group.count}
              href={group.href}
              action={group.action}
            />
            <slot.list.Component {...slot.list.props}>
              {group.children}
            </slot.list.Component>
          </slot.content.Component>
        </slot.group.Component>
      ))}
    </slot.root.Component>
  );
}
