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
      auto: "",
    },
    fullWidth: {
      true: "w-full",
      false: "",
    },
  },
  defaultVariants: {
    fit: "none",
    aspectRatio: "auto",
    fullWidth: false,
  },
});

export type ImageVariantProps = VariantProps<typeof imageVariants>;
