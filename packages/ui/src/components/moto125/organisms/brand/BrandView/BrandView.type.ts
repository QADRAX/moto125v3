import type { Article, Company, Moto, MotoType } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import type { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import type { BrandHeader } from "../../../molecules/brand/BrandHeader/BrandHeader.js";
import type { RelatedArticlesList } from "../../../molecules/article/RelatedArticlesList/RelatedArticlesList.js";
import type { BrandMotoSections } from "../../../molecules/brand/BrandMotoSections/BrandMotoSections.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type BrandViewSlotMap = {
  root: typeof Container;
  breadcrumbs: typeof Breadcrumbs;
  brandHeader: typeof BrandHeader;
  relatedList: typeof RelatedArticlesList;
  motoSectionsWrap: typeof Box;
  motoSections: typeof BrandMotoSections;
};

export type BrandViewOwnProps = {
  company: Company;
  breadcrumbs?: BreadcrumbItem[];
  relatedArticles?: Article[];
  motos?: Moto[];
  motoTypes?: MotoType[];
  defaultActiveOnly?: boolean;
  className?: string;
  sx?: Sx;
};

export type BrandViewProps = BrandViewOwnProps &
  CreateSlotsAndSlotProps<BrandViewSlotMap>;
