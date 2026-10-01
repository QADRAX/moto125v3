import type { FacetOption } from "../../../../../utils/catalog/types.js";
import type { FacetIconVariant } from "../../../atoms/media/FacetIcon/FacetIcon.type.js";

export type IconFacetMenuProps = {
  label: string;
  options: FacetOption[];
  selected?: string[];
  single?: boolean;
  onChange: (next: string[] | undefined) => void;
  /** Treat option values as powertrain keys (SVG icons). */
  powertrainIcons?: boolean;
  /** Show brand/class/type PNGs (off by default — price/year/article type stay text-only). */
  showIcons?: boolean;
  /** Strapi icon presentation (marcas / clases / tipos → `plain`). */
  iconVariant?: FacetIconVariant;
  /** Icon-first trigger (default): hide label text, keep aria-label. */
  iconOnly?: boolean;
  /** Stretch trigger to fill the filter field row. */
  fullWidth?: boolean;
  /** Dropdown opens above (`top`) or below (`bottom`, default). */
  placement?: "top" | "bottom";
  /** Sticky text filter inside the panel (e.g. long brand lists). */
  searchable?: boolean;
  /** Placeholder for the search field when `searchable`. */
  searchPlaceholder?: string;
  /** Aria/template for opening the facet menu. Use `{label}`. */
  openFacetAria?: string;
  /** Selected count template. Use `{count}`. */
  selectedCountLabel?: string;
  /** Empty search results copy. */
  searchEmptyLabel?: string;
};
