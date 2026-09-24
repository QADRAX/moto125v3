"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import type { Moto } from "@moto125/domain-types";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";

export type MotoGenerationStripProps = {
  current: Moto;
  generations: Moto[];
  className?: string;
};

/** Horizontal strip of sibling model generations (same modelName + brand). */
export function MotoGenerationStrip({
  current,
  generations,
  className,
}: MotoGenerationStripProps) {
  const m = useUiMessages();
  const { Link } = useUi();
  if (!generations.length) return null;

  const all = [current, ...generations].sort(
    (a, b) => (b.year ?? 0) - (a.year ?? 0),
  );

  return (
    <Section title={m.catalog.generations} mt="lg" className={className}>
      <Stack direction="row" wrap gap="sm">
        {all.map((moto) => {
          const isCurrent = moto.documentId === current.documentId;
          const label = [
            moto.year != null ? String(moto.year) : null,
            moto.normativa === "Euro 5plus"
              ? "Euro 5+"
              : moto.normativa ?? null,
            moto.active ? m.catalog.inStores : m.catalog.historical,
          ]
            .filter(Boolean)
            .join(" · ");

          const inner = (
            <Badge
              variant={isCurrent ? "filled" : "outlined"}
              color={isCurrent ? "primary" : "default"}
            >
              {label || (moto.fullName ?? moto.modelName)}
            </Badge>
          );

          if (isCurrent) {
            return (
              <span key={moto.documentId} aria-current="page">
                {inner}
              </span>
            );
          }

          return (
            <Link
              key={moto.documentId}
              href={`/moto/${moto.moto125Id}`}
              className="no-underline"
            >
              {inner}
            </Link>
          );
        })}
      </Stack>
      <Text component="p" variant="caption" opacity="muted" mt="sm" mb="none">
        {current.fullName ?? current.modelName}
      </Text>
    </Section>
  );
}
