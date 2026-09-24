import type { Company } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import type { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import type { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import type { TextField } from "../../../../generic/atoms/forms/TextField/TextField.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { CompanyMediaCard } from "../../../molecules/media/CompanyMediaCard/CompanyMediaCard.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type BrandsListViewSlotMap = {
  root: typeof Container;
  breadcrumbs: typeof Breadcrumbs;
  title: typeof Heading;
  searchField: typeof TextField;
  grid: typeof Box;
  card: typeof CompanyMediaCard;
};

/** Props for {@link BrandsListView}. */
export type BrandsListViewOwnProps = {
  companies: Company[];
  breadcrumbs?: BreadcrumbItem[];
  searchQuery?: string;
  onSearchQueryChange?: (q: string) => void;
  className?: string;
  sx?: Sx;
};

export type BrandsListViewProps = BrandsListViewOwnProps &
  CreateSlotsAndSlotProps<BrandsListViewSlotMap>;
