import { useSlots } from "../../../../../types/useSlots.js";
import { GroupLabel } from "../GroupLabel/GroupLabel.js";
import { groupedGridStyles } from "./GroupedGrid.styles.js";
import type { GroupedGridProps } from "./GroupedGrid.type.js";

/**
 * Stack of groups with a shared left rail; each body is a {@link Grid}.
 * Items are passed already rendered via `groups[].children`.
 */
export function GroupedGrid({
  groups,
  gap = "xl",
  gridProps,
  slots,
  slotProps,
}: GroupedGridProps) {
  const slot = useSlots(groupedGridStyles, {
    slots,
    slotProps,
    extras: {
      root: { gap },
      grid: {
        min: gridProps?.min ?? ("md" as const),
        gap: gridProps?.gap ?? ("md" as const),
        columns: gridProps?.columns,
        columnsSm: gridProps?.columnsSm,
        columnsMd: gridProps?.columnsMd,
        columnsLg: gridProps?.columnsLg,
        itemsStretch: gridProps?.itemsStretch,
      },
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
            <slot.grid.Component {...slot.grid.props}>
              {group.children}
            </slot.grid.Component>
          </slot.content.Component>
        </slot.group.Component>
      ))}
    </slot.root.Component>
  );
}
