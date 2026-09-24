import { cva, type VariantProps } from "class-variance-authority";

export const imageVariants = cva("max-w-full", {
  variants: {
    variant: {
      default: "",
      zoomThumb:
        "h-auto transition-transform duration-200 ease-out hover:scale-[1.01]",
      lightbox: "max-h-[95vh] max-w-[95vw] object-contain shadow-2xl",
      brandLogo: "block w-auto max-w-none",
      footerLogo: "h-8 w-auto",
      mediaCover: "h-full w-full object-cover",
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
      auto: "",
    },
    fullWidth: {
      true: "w-full",
      false: "",
    },
  },
  defaultVariants: {
    variant: "default",
    fit: "none",
    aspectRatio: "auto",
    fullWidth: false,
  },
});

export type ImageVariantProps = VariantProps<typeof imageVariants>;
