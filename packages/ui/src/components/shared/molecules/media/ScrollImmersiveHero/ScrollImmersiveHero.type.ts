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
   * Optional fixed track height in viewport multiples.
   * When omitted, track length follows stage height travel (image-aware).
   */
  trackVh?: number;
  /** When set, the stage becomes a full-bleed link. */
  href?: string;
  /** `aria-label` for the link; defaults to `alt`. */
  linkAriaLabel?: string;
  /**
   * Shows a button at the foot of the first screen that scrolls to the content
   * below the hero. It fades out as soon as the page scrolls.
   */
  scrollCueLabel?: string;
  /** Overlay content (title / meta). */
  children?: React.ReactNode;
};

export type ScrollImmersiveHeroProps = ScrollImmersiveHeroOwnProps &
  SlotableComponentProps<ScrollImmersiveHeroSlotMap>;
