import type { MotoClass } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { Sx } from "../../../../../utils/sx.js";

export type MotosClassesViewProps = {
  motoClasses: MotoClass[];
  /** Count keyed by `documentId`. */
  counts?: Record<string, number>;
  breadcrumbs?: BreadcrumbItem[];
  title?: string;
  className?: string;
  sx?: Sx;
};
