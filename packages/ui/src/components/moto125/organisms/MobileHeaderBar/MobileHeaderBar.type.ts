export type MobileHeaderBarProps = {
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  menuOpen: boolean;
  onOpenMenu: () => void;
  className?: string;
};
