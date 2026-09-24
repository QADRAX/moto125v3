/** Props for {@link MobileHeaderBar}: compact mobile top bar with menu control. */
export type MobileHeaderBarProps = {
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  menuOpen: boolean;
  onOpenMenu: () => void;
  className?: string;
};
