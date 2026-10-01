import type { UiLinkComponent } from "../../../../../types/link.js";

/** Props for {@link MobileHeaderBar}: compact mobile top bar with menu control. */
export type MobileHeaderBarLabels = {
  openMenu: string;
};

export type MobileHeaderBarOwnProps = {
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  menuOpen: boolean;
  onOpenMenu: () => void;
  labels: MobileHeaderBarLabels;
  /** Host link component (default `<a>`). */
  Link?: UiLinkComponent;
};

export type MobileHeaderBarProps = MobileHeaderBarOwnProps;
