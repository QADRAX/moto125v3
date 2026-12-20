import type { LogoBoxVariantProps } from "./LogoBox.variants.js";

/** Props for a brand logo in a fixed box, with the name as fallback. */
export type LogoBoxOwnProps = {
  name: string;
  src?: string;
  size?: LogoBoxVariantProps["size"];
  /**
   * Visible part of the image. With it, wide and square logos take the same
   * surface, centered, whatever margins their files have.
   */
  box?: {
    size: readonly [number, number];
    crop: readonly [number, number, number, number];
  };
  /** In the middle of its box instead of at the start. */
  centered?: boolean;
  /** Placeholder until it loads, then fades in. Only for client content. */
  reveal?: boolean;
  /** The name is printed beside it: no text alternative nor fallback. */
  decorative?: boolean;
};

export type LogoBoxProps = LogoBoxOwnProps;
