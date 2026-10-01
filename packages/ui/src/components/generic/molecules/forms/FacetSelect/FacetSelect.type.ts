import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { FacetOption } from "../../../../../utils/catalog/types.js";
import type { FacetSelectSlotMap } from "./FacetSelect.styles.js";

/** Single-value facet select (GET forms or controlled). */
export type FacetSelectOwnProps = {
  label: string;
  name: string;
  options: FacetOption[];
  value?: string;
  /** Placeholder / “all” option label. */
  allLabel?: string;
  /** When provided with form GET, native submit works; else onChange. */
  onChange?: (value: string) => void;
};

export type FacetSelectProps = FacetSelectOwnProps &
  SlotableComponentProps<FacetSelectSlotMap>;
