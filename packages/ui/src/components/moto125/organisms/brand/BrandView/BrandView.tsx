import { useSlots } from "../../../../../types/useSlots.js";
import type { BrandViewProps } from "./BrandView.type.js";
import { brandViewStyles } from "./BrandView.styles.js";

/** Brand detail page: header → related articles → moto sections. */
export function BrandView({
  company,
  breadcrumbs,
  relatedArticles,
  motos,
  motoTypes,
  defaultActiveOnly = true,
  className,
  sx,
  slots,
  slotProps,
}: BrandViewProps) {
  const slot = useSlots(brandViewStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      brandHeader: { company },
      relatedList: { articles: relatedArticles },
      motoSections: { motos, motoTypes, defaultActiveOnly },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      {breadcrumbs?.length ? (
        <slot.breadcrumbs.Component {...slot.breadcrumbs.props} items={breadcrumbs} />
      ) : null}
      <slot.brandHeader.Component {...slot.brandHeader.props} />
      <slot.relatedList.Component {...slot.relatedList.props} />
      <slot.motoSectionsWrap.Component {...slot.motoSectionsWrap.props}>
        <slot.motoSections.Component {...slot.motoSections.props} />
      </slot.motoSectionsWrap.Component>
    </slot.root.Component>
  );
}
