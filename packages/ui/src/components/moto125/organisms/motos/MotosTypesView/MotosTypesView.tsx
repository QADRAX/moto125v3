"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { TaxonomyCard } from "../../../molecules/motos/TaxonomyCard/TaxonomyCard.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { slugify } from "../../../../../utils/slugify.js";
import type { MotosTypesViewProps } from "./MotosTypesView.type.js";

/** `/motos/[class]` type picker view. */
export function MotosTypesView({
  title,
  motoTypes,
  counts,
  breadcrumbs,
  className,
  sx,
}: MotosTypesViewProps) {
  const m = useUiMessages();
  return (
    <Container variant="page" className={className} sx={sx}>
      {breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}
      <Heading level={1} sx={{ mb: "md", fontSize: "2xl", fontWeight: "bold" }}>
        {title}
      </Heading>
      <EntityGrid columns={1} columnsSm={2} columnsMd={3} gap="lg">
        {motoTypes.map((type) => {
          const label = type.fullName ?? type.name ?? "Tipo";
          const classSlug = slugify(type.motoClass?.name ?? title);
          const typeSlug = slugify(type.name ?? type.fullName ?? label);
          return (
            <TaxonomyCard
              key={type.documentId}
              variant="type"
              name={label}
              href={`/motos/${classSlug}/${typeSlug}`}
              imageUrl={mediaUrl(type.image?.url) ?? undefined}
              count={counts?.[type.documentId]}
            />
          );
        })}
      </EntityGrid>
    </Container>
  );
}
