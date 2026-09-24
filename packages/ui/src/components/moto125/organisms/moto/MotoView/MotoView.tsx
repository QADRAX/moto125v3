import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { MotoPageHeader } from "../../../molecules/moto/MotoPageHeader/MotoPageHeader.js";
import { MotoFichaTecnicaBlock } from "../../../molecules/moto/MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.js";
import { MotoImageGallery } from "../../../molecules/moto/MotoImageGallery/MotoImageGallery.js";
import { RelatedArticlesList } from "../../../molecules/article/RelatedArticlesList/RelatedArticlesList.js";
import type { MotoViewProps } from "./MotoView.type.js";

/** Moto detail page: header → ficha → related → gallery. */
export function MotoView({
  moto,
  breadcrumbs,
  relatedArticles,
  className,
  sx,
}: MotoViewProps) {
  return (
    <Container className={className} sx={sx}>
      {breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}
      <MotoPageHeader moto={moto} />
      <MotoFichaTecnicaBlock ficha={moto.fichaTecnica} />
      <RelatedArticlesList articles={relatedArticles} />
      <MotoImageGallery moto={moto} />
    </Container>
  );
}
