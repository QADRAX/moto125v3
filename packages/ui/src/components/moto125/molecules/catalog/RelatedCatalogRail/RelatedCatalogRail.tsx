"use client";

import { useUi, useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import type { Moto } from "@moto125/domain-types";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { MotoMediaGridItem } from "../../../atoms/MotoMediaGridItem/MotoMediaGridItem.js";

export type RelatedCatalogRailProps = {
  title: string;
  motos: Moto[];
  viewAllHref?: string;
  viewAllLabel?: string;
  /** Preserves catalog filters on moto cards. */
  hrefQuery?: Record<string, string>;
  className?: string;
};

/** “More like this” moto grid with optional CTA to a filtered list. */
export function RelatedCatalogRail({
  title,
  motos,
  viewAllHref,
  viewAllLabel,
  hrefQuery,
  className,
}: RelatedCatalogRailProps) {
  const m = useUiMessages();
  const { Link } = useUi();
  if (!motos.length) return null;

  return (
    <Section
      title={title}
      mt="lg"
      className={className}
      action={
        viewAllHref ? (
          <Button
            component={Link}
            href={viewAllHref}
            variant="text"
            size="small"
            color="primary"
          >
            {viewAllLabel ?? m.catalog.viewAllFiltered}
          </Button>
        ) : undefined
      }
    >
      <EntityGrid columns={2} columnsMd={3} columnsLg={4} gap="md">
        {motos.map((moto) => (
          <MotoMediaGridItem
            key={moto.documentId}
            moto={moto}
            hrefQuery={hrefQuery}
          />
        ))}
      </EntityGrid>
    </Section>
  );
}
