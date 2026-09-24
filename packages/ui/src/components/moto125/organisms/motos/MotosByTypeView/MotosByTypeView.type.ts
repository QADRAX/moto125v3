import type { Moto } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import type { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import type { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import type { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { MotoMediaCard } from "../../../molecules/media/MotoMediaCard/MotoMediaCard.js";

export type MotosByTypeViewOwnProps = {
  title: string;
  motos: Moto[];
  breadcrumbs?: BreadcrumbItem[];
  className?: string;
  sx?: Sx;
};

export type MotosByTypeViewProps = MotosByTypeViewOwnProps;
