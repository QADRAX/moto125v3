import { cva, type VariantProps } from "class-variance-authority";

export const overlayVariants = cva("ui-scrim-in fixed inset-0", {
  variants: {
    variant: {
      scrim: "z-[1000] flex items-center justify-center bg-black/90",
      backdrop: "z-[1000] bg-black/50",
    },
  },
  defaultVariants: {
    variant: "scrim",
  },
});

export type OverlayVariantProps = VariantProps<typeof overlayVariants>;
