export type HeaderBrandSize = "sm" | "md" | "lg" | "xl" | "bar";

export type HeaderBrandProps = {
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  /** `bar` = fixed 32px height for main + compact header (avoids scroll flicker). */
  size?: HeaderBrandSize;
  href?: string;
  className?: string;
  onNavigate?: () => void;
};
