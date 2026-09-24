"use client";

import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { slugify } from "../../../../../utils/slugify.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { MotosTypesViewProps } from "./MotosTypesView.type.js";
import { motosTypesViewStyles } from "./MotosTypesView.styles.js";

/** `/motos/[class]` type picker view. */
export function MotosTypesView({
  title,
  motoTypes,
  counts,
  breadcrumbs,
  className,
  sx,
  slots,
  slotProps,
}: MotosTypesViewProps) {
  const m = useUiMessages();

  const slot = useSlots(motosTypesViewStyles, {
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
      <slot.grid.Component columns={2} columnsMd={3} {...slot.grid.props}>
        {motoTypes.map((type) => {
          const label = type.fullName ?? type.name ?? m.motos.typeFallback;
          const classSlug = slugify(type.motoClass?.name ?? title);
          const typeSlug = slugify(type.name ?? type.fullName ?? label);
          return (
            <slot.card.Component
              key={type.documentId}
              {...slot.card.props}
              variant="type"
              name={label}
              href={`/motos/${classSlug}/${typeSlug}`}
              imageUrl={mediaUrl(type.image?.url) ?? undefined}
              count={counts?.[type.documentId]}
            />
          );
        })}
      </slot.grid.Component>
    </slot.root.Component>
  );
}
