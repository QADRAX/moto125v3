import { useSlots } from "../../../../../types/useSlots.js";
import { groupLabelStyles } from "./GroupLabel.styles.js";
import type { GroupLabelProps } from "./GroupLabel.type.js";

/**
 * Compact group header: uppercase title · count, optional trailing action.
 * Pair with {@link GroupedList} / {@link GroupedGrid} (rail lives on the group shell).
 */
export function GroupLabel({
  label,
  count,
  href,
  action,
  slots,
  slotProps,
}: GroupLabelProps) {
  const slot = useSlots(groupLabelStyles, {
    slots,
    slotProps,
    extras: {
      title: { title: label },
      titleLink: href
        ? { href, title: label, children: label }
        : undefined,
      count:
        count != null
          ? { children: `· ${count}` }
          : undefined,
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.titleWrap.Component {...slot.titleWrap.props}>
        <slot.title.Component {...slot.title.props}>
          {href ? (
            <slot.titleLink.Component {...slot.titleLink.props} />
          ) : (
            label
          )}
        </slot.title.Component>
        {count != null ? (
          <slot.count.Component {...slot.count.props} />
        ) : null}
      </slot.titleWrap.Component>
      {action ? (
        <slot.action.Component {...slot.action.props}>{action}</slot.action.Component>
      ) : null}
    </slot.root.Component>
  );
}
