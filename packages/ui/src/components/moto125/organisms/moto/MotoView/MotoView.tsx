import { useSlots } from "../../../../../types/useSlots.js";
import type { MotoViewProps } from "./MotoView.type.js";
import { motoViewStyles } from "./MotoView.styles.js";

/** Moto detail page: header → ficha → related → gallery. */
export function MotoView({
  moto,
  breadcrumbs,
  relatedArticles,
  className,
  sx,
  slots,
  slotProps,
}: MotoViewProps) {
  const slot = useSlots(motoViewStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      breadcrumbs: breadcrumbs?.length ? { items: breadcrumbs } : undefined,
      pageHeader: { moto },
      ficha: { ficha: moto.fichaTecnica },
      relatedList: { articles: relatedArticles },
      gallery: { moto },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      {breadcrumbs?.length ? (
        <slot.breadcrumbs.Component {...slot.breadcrumbs.props} />
      ) : null}
      <slot.pageHeader.Component {...slot.pageHeader.props} />
      <slot.ficha.Component {...slot.ficha.props} />
      <slot.relatedList.Component {...slot.relatedList.props} />
      <slot.gallery.Component {...slot.gallery.props} />
    </slot.root.Component>
  );
}
