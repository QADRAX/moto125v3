export type FacetIconVariant = "tile" | "plain";
export type FacetIconSize = "sm" | "md" | "lg";

export type FacetIconOwnProps = {
  /** Remote PNG/JPG from Strapi (brand / type / class). */
  iconUrl?: string;
  /** Powertrain value (`electrico`, `combustion`, `hibrido`) for SVG. */
  powertrainValue?: string;
  /** Fallback initials when no image. */
  label?: string;
  size?: FacetIconSize;
  /**
   * `tile` — bordered padded box (legacy).
   * `plain` — transparent PNG, no box (marcas / clases / tipos).
   */
  variant?: FacetIconVariant;
};

export type FacetIconProps = FacetIconOwnProps;
