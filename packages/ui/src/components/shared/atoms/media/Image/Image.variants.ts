import { cva, type VariantProps } from "class-variance-authority";

export const imageVariants = cva("max-w-full", {
  variants: {
    interactive: {
      true: "transition-transform group-hover:scale-[1.02]",
      false: "",
    },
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
    interactive: false,
    fit: "none",
    aspectRatio: "auto",
  },
});

export type ImageVariantProps = VariantProps<typeof imageVariants>;
