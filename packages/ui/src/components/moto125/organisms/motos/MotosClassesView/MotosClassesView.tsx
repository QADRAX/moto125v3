"use client";

import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { TaxonomyCard } from "../../../molecules/motos/TaxonomyCard/TaxonomyCard.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { slugify } from "../../../../../utils/slugify.js";
import type { MotosClassesViewProps } from "./MotosClassesView.type.js";

/** `/motos` class picker view. */
export function MotosClassesView({
  motoClasses,
  counts,
  breadcrumbs,
  title = "Motos",
  className,
  sx,
}: MotosClassesViewProps) {
  useUiMessages();
  return (
    <Container variant="page" className={className} sx={sx}>
      {breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}
      <Heading level={1} sx={{ mb: "md", fontSize: "2xl", fontWeight: "bold" }}>
        {title}
      </Heading>
      <EntityGrid columns={1} columnsSm={2} columnsMd={3} gap="lg">
        {motoClasses.map((clazz) => (
          <TaxonomyCard
            key={clazz.documentId}
            variant="class"
            name={clazz.name}
            href={`/motos/${slugify(clazz.name)}`}
            imageUrl={mediaUrl(clazz.image?.url) ?? undefined}
            count={counts?.[clazz.documentId]}
          />
        ))}
      </EntityGrid>
    </Container>
  );
}
