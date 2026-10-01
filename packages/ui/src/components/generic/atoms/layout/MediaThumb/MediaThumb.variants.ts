import { cva, type VariantProps } from "class-variance-authority";

export const mediaThumbVariants = cva(
  "relative block shrink-0 overflow-hidden",
  {
    variants: {
      variant: {
        photo: "bg-[var(--color-surface-2)]",
        cover: "bg-[var(--color-surface-2)]",
        logo: "bg-transparent",
      },
      rounded: {
        true: "rounded-md",
        false: "rounded-none",
      },
      skeleton: {
        true: "ui-media-skeleton",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: "logo",
        skeleton: true,
        class: "bg-transparent ui-media-skeleton",
      },
    ],
    defaultVariants: {
      variant: "photo",
      rounded: true,
      skeleton: false,
    },
  },
);

export const mediaThumbImageVariants = cva(
  "absolute inset-0 block h-full w-full max-w-none",
  {
    variants: {
      fit: {
        cover: "object-cover",
        contain: "object-contain",
      },
    },
    defaultVariants: {
      fit: "cover",
    },
  },
);

export type MediaThumbVariantProps = VariantProps<typeof mediaThumbVariants>;
