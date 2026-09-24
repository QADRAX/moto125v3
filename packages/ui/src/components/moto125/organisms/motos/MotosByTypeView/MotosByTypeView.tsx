import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { MotoMediaCard } from "../../../molecules/media/MotoMediaCard/MotoMediaCard.js";
import type { MotosByTypeViewProps } from "./MotosByTypeView.type.js";

/** `/motos/[class]/[type]` moto list view. */
export function MotosByTypeView({
  title,
  motos,
  breadcrumbs,
  className,
  sx,
}: MotosByTypeViewProps) {
  return (
    <Container variant="page" className={className} sx={sx}>
      {breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}
      <Heading level={1} sx={{ mb: "md", fontSize: "2xl", fontWeight: "bold" }}>
        {title}
      </Heading>
      <EntityGrid columns={1} columnsSm={2} columnsMd={3} gap="lg">
        {motos.map((moto) => (
          <Box key={moto.documentId} sx={{ hoverScale: "subtle" }}>
            <MotoMediaCard moto={moto} />
          </Box>
        ))}
      </EntityGrid>
    </Container>
  );
}
