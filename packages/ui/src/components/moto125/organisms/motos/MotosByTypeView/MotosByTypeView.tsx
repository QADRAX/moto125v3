import { useSlots } from "../../../../../types/useSlots.js";
import type { MotosByTypeViewProps } from "./MotosByTypeView.type.js";
import { motosByTypeViewStyles } from "./MotosByTypeView.styles.js";

/** `/motos/[class]/[type]` moto list view. */
export function MotosByTypeView({
  title,
  motos,
  breadcrumbs,
  className,
  sx,
  slots,
  slotProps,
}: MotosByTypeViewProps) {
  const slot = useSlots(motosByTypeViewStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: { title: { children: title } },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      {breadcrumbs?.length ? (
        <slot.breadcrumbs.Component {...slot.breadcrumbs.props} items={breadcrumbs} />
      ) : null}
      <slot.title.Component {...slot.title.props} />
      <slot.grid.Component columns={2} columnsMd={3} gap="lg" {...slot.grid.props}>
        {motos.map((moto) => (
          <slot.cardWrap.Component key={moto.documentId} {...slot.cardWrap.props}>
            <slot.card.Component {...slot.card.props} moto={moto} />
          </slot.cardWrap.Component>
        ))}
      </slot.grid.Component>
    </slot.root.Component>
  );
}
