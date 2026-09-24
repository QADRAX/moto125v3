import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { TaxonomyCard } from "../../../molecules/motos/TaxonomyCard/TaxonomyCard.js";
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
  return (
    <Container className={className} sx={sx}>
      {breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}
      <Heading level={1} sx={{ mb: "md", fontSize: "2xl", fontWeight: "bold" }}>
        {title}
      </Heading>
      <Box sx={{ display: "grid", gridCols: "taxonomy" }}>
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
      </Box>
    </Container>
  );
}
