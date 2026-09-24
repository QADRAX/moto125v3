import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { HeaderBrandSlotMap } from "./HeaderBrand.styles.js";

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
  className?: string;
  onNavigate?: () => void;
};

export type HeaderBrandProps = HeaderBrandOwnProps &
  CreateSlotsAndSlotProps<HeaderBrandSlotMap>;
