import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { ScrollImmersiveHeroSlotMap } from "./ScrollImmersiveHero.styles.js";

/**
 * Props for {@link ScrollImmersiveHero}: sticky fullscreen → page hero scrub
 * with pan-only media and rising title overlay.
 */
export type ScrollImmersiveHeroOwnProps = {
  /** Cover image URL. */
  src?: string;
  /** Accessible name for the image (and default link label). */
  alt: string;
  /**
   * Scroll track height in viewport multiples (sticky stage is 1×).
   * @default 2
   */
  trackVh?: number;
  /** When set, the stage becomes a full-bleed link (home hero). */
  href?: string;
  /** `aria-label` for the link; defaults to `alt`. */
  linkAriaLabel?: string;
  /** Overlay content (title / meta). */
  children?: React.ReactNode;
};

export type ScrollImmersiveHeroProps = ScrollImmersiveHeroOwnProps &
  SlotableComponentProps<ScrollImmersiveHeroSlotMap>;
