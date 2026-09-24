import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { MotoMediaGridItem } from "../../../atoms/MotoMediaGridItem/MotoMediaGridItem.js";
import type { MotosByTypeViewProps } from "./MotosByTypeView.type.js";

/** `/motos/[class]/[type]` moto list view. */
export function MotosByTypeView({
  title,
  motos,
  breadcrumbs,
}: MotosByTypeViewProps) {
  return (
    <Container variant="page">
      {breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}
      <Heading level={1} appearance="page" mb="md">
        {title}
      </Heading>
      <EntityGrid columns={1} columnsSm={2} columnsMd={3} gap="lg">
        {motos.map((moto) => (
          <MotoMediaGridItem key={moto.documentId} moto={moto} />
        ))}
      </EntityGrid>
    </Container>
  );
}
