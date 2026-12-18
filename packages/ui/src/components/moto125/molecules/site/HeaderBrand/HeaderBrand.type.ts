import type { UiLinkComponent } from "../../../../../types/link.js";

/**
 * Props for {@link HeaderBrand}: site logo + name link used in headers.
 */
export type HeaderBrandSize = "sm" | "md" | "lg" | "xl" | "bar";

export type HeaderBrandOwnProps = {
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  /** `bar` fixes logo height for main/compact headers (reduces scroll flicker). */
  size?: HeaderBrandSize;
  href?: string;
  onNavigate?: () => void;
  /** Host link component (default `<a>`). */
  Link?: UiLinkComponent;
};

export type HeaderBrandProps = HeaderBrandOwnProps;
