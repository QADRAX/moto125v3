"use client";

import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { slugify } from "../../../../../utils/slugify.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { MotosClassesViewProps } from "./MotosClassesView.type.js";
import { motosClassesViewStyles } from "./MotosClassesView.styles.js";

/** `/motos` class picker view. */
export function MotosClassesView({
  motoClasses,
  counts,
  breadcrumbs,
  title,
  className,
  sx,
  slots,
  slotProps,
}: MotosClassesViewProps) {
  const m = useUiMessages();
  const resolvedTitle = title ?? m.motos.title;

  const slot = useSlots(motosClassesViewStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: { title: { children: resolvedTitle } },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      {breadcrumbs?.length ? (
        <slot.breadcrumbs.Component {...slot.breadcrumbs.props} items={breadcrumbs} />
      ) : null}
      <slot.title.Component {...slot.title.props} />
      <slot.grid.Component columns={2} columnsMd={3} {...slot.grid.props}>
        {motoClasses.map((clazz) => (
          <slot.card.Component
            key={clazz.documentId}
            {...slot.card.props}
            variant="class"
            name={clazz.name}
            href={`/motos/${slugify(clazz.name)}`}
            imageUrl={mediaUrl(clazz.image?.url) ?? undefined}
            count={counts?.[clazz.documentId]}
          />
        ))}
      </slot.grid.Component>
    </slot.root.Component>
  );
}
