import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { BrandHeader } from "../../../molecules/brand/BrandHeader/BrandHeader.js";
import { BrandMotoSections } from "../../../molecules/brand/BrandMotoSections/BrandMotoSections.js";
import { RelatedArticlesList } from "../../../molecules/article/RelatedArticlesList/RelatedArticlesList.js";
import type { BrandViewProps } from "./BrandView.type.js";

/** Brand detail page: header → related articles → moto sections. */
export function BrandView({
  company,
  breadcrumbs,
  relatedArticles,
  motos,
  motoTypes,
  defaultActiveOnly = true,
  className,
  sx,
}: BrandViewProps) {
  return (
    <Container className={className} sx={sx}>
      {breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}
      <BrandHeader company={company} />
      <RelatedArticlesList articles={relatedArticles} />
      <Box sx={{ mt: "xl" }}>
        <BrandMotoSections
          motos={motos}
          motoTypes={motoTypes}
          defaultActiveOnly={defaultActiveOnly}
        />
      </Box>
    </Container>
  );
}
