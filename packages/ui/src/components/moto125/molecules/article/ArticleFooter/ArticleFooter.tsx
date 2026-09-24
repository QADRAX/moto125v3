"use client";

import type { Article } from "@moto125/domain-types";
import { useSlots } from "../../../../../types/useSlots.js";
import type { ArticleFooterProps } from "./ArticleFooter.type.js";
import { articleFooterStyles } from "./ArticleFooter.styles.js";

/** Tag badges shown below article content. */
export function ArticleFooter({
  article,
  className,
  slots,
  slotProps,
}: ArticleFooterProps) {
  const slot = useSlots(articleFooterStyles, { slots, slotProps, className });

  if (!article.tags?.length) return null;

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.tags.Component {...slot.tags.props}>
        {article.tags.map((t) => (
          <slot.badge.Component key={t.id} {...slot.badge.props}>
            {t.Value ?? "#tag"}
          </slot.badge.Component>
        ))}
      </slot.tags.Component>
    </slot.root.Component>
  );
}

export type { Article };
