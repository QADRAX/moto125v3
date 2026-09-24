import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { BrandHeaderProps } from "./BrandHeader.type.js";
import { brandHeaderStyles } from "./BrandHeader.styles.js";

function normalizeExternalUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return trimmed;
  if (/^\/\//.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/** Brand detail header: logo, name, external URL, markdown description. */
export function BrandHeader({
  company,
  className,
  sx,
  slots,
  slotProps,
}: BrandHeaderProps) {
  const img = mediaUrl(company.image?.url);
  const externalUrl = normalizeExternalUrl(company.url);

  const slot = useSlots(brandHeaderStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      logo: img ? { src: img, alt: company.name } : undefined,
      title: { children: company.name },
      link: externalUrl
        ? { href: externalUrl, children: company.url }
        : undefined,
      description: company.description
        ? { source: company.description }
        : undefined,
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      {img ? <slot.logo.Component {...slot.logo.props} /> : null}
      <slot.content.Component {...slot.content.props}>
        <slot.title.Component {...slot.title.props} />
        {externalUrl ? <slot.link.Component {...slot.link.props} /> : null}
        {company.description ? (
          <Box sx={{ mt: "sm", maxWidth: "lg" }}>
            <slot.description.Component {...slot.description.props} />
          </Box>
        ) : null}
      </slot.content.Component>
    </slot.root.Component>
  );
}
