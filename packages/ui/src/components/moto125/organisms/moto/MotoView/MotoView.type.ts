import type { Article, Moto } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { MotoViewSlotMap } from "./MotoView.styles.js";

export type MotoViewOwnProps = {
  moto: Moto;
  breadcrumbs?: BreadcrumbItem[];
  relatedArticles?: Article[];
  className?: string;
  sx?: Sx;
};

export type MotoViewProps = MotoViewOwnProps &
  CreateSlotsAndSlotProps<MotoViewSlotMap>;
