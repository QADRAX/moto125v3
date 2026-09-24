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
  title = "Selecciona la clase de moto",
}: MotosClassesViewProps) {
  useUiMessages();
  return (
    <Container>
      {breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}
      <Heading level={1} appearance="brand" mb="md">
        {title}
      </Heading>
      <EntityGrid columns={2} gap="lg">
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
