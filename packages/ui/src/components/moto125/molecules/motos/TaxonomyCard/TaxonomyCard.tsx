"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { TaxonomyCardProps } from "./TaxonomyCard.type.js";
import { taxonomyCardStyles } from "./TaxonomyCard.styles.js";

/** Class/type taxonomy card (ClassCard / TypeCard parity). */
export function TaxonomyCard({
  variant = "class",
  name,
  href,
  imageUrl,
  count,
  subtitle,
  className,
  sx,
  slots,
  slotProps,
}: TaxonomyCardProps) {
  const m = useUiMessages();
  const countLabel =
    typeof count !== "number"
      ? m.motos.exploreModels
      : count === 0
        ? m.motos.noModels
        : formatMessage(m.motos.modelCount, { count: String(count) });
  const footer =
    subtitle ??
    (variant === "class" ? m.motos.exploreTypes : m.motos.exploreModels);

  const slot = useSlots(taxonomyCardStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      root: { href, "aria-label": `${name} — ${countLabel}` },
      image: { src: imageUrl ?? "", alt: name },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.media.Component {...slot.media.props}>
        <slot.badge.Component {...slot.badge.props}>{countLabel}</slot.badge.Component>
        {imageUrl ? <slot.image.Component {...slot.image.props} /> : null}
      </slot.media.Component>
      <slot.body.Component {...slot.body.props}>
        <slot.title.Component {...slot.title.props}>{name}</slot.title.Component>
        <slot.subtitle.Component {...slot.subtitle.props}>
          {footer}
        </slot.subtitle.Component>
      </slot.body.Component>
    </slot.root.Component>
  );
}
