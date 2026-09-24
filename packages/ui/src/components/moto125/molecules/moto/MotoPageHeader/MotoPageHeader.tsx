import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { slugify } from "../../../../../utils/slugify.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { MotoPageHeaderProps } from "./MotoPageHeader.type.js";
import { motoPageHeaderStyles } from "./MotoPageHeader.styles.js";

/** Moto detail header (MotoHeader parity). */
export function MotoPageHeader({
  moto,
  className,
  sx,
  slots,
  slotProps,
}: MotoPageHeaderProps) {
  const title = moto.fullName ?? moto.modelName;
  const img = mediaUrl(moto.images?.[0]?.url);
  const company = moto.company;

  const slot = useSlots(motoPageHeaderStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      title: { children: title },
      companyLogoLink: company?.image?.url
        ? { href: `/marcas/${slugify(company.name)}` }
        : undefined,
      companyLogo: company?.image?.url
        ? {
            src: mediaUrl(company.image.url) ?? "",
            alt: company.name,
          }
        : undefined,
      companyLink: company
        ? {
            href: `/marcas/${slugify(company.name)}`,
            children: company.name,
          }
        : undefined,
      heroImage: img
        ? { src: img, alt: title }
        : undefined,
      description: moto.description
        ? { children: moto.description }
        : undefined,
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.title.Component {...slot.title.props} />
      {company ? (
        <slot.companyRow.Component {...slot.companyRow.props}>
          {company.image?.url ? (
            <slot.companyLogoLink.Component {...slot.companyLogoLink.props}>
              <slot.companyLogo.Component {...slot.companyLogo.props} />
            </slot.companyLogoLink.Component>
          ) : null}
          <slot.companyLink.Component {...slot.companyLink.props} />
        </slot.companyRow.Component>
      ) : null}
      {img ? <slot.heroImage.Component {...slot.heroImage.props} /> : null}
      {moto.description ? (
        <slot.description.Component {...slot.description.props} />
      ) : null}
    </slot.root.Component>
  );
}
