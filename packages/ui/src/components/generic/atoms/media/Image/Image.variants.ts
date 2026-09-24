import { cva, type VariantProps } from "class-variance-authority";

export const imageVariants = cva("max-w-full", {
  variants: {
    fit: {
      cover: "object-cover",
      contain: "object-contain",
      fill: "object-fill",
      none: "h-auto",
    },
    aspectRatio: {
      video: "aspect-video",
      photo: "aspect-[3/2]",
      square: "aspect-square",
      /** No aspect-ratio utility — intrinsic sizing only. */
      auto: "",
    },
  },
  defaultVariants: {
    fit: "none",
    aspectRatio: "auto",
  },
});

export type ImageVariantProps = VariantProps<typeof imageVariants>;
