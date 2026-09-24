import { cva, type VariantProps } from "class-variance-authority";

export const overlayVariants = cva("fixed inset-0", {
  variants: {
    variant: {
      scrim: "z-[1000] flex items-center justify-center bg-black/90",
      backdrop: "z-[1000] bg-black/30",
      drawer: "md:hidden z-[990] bg-black/30",
    },
  },
  defaultVariants: {
    variant: "scrim",
  },
});

export type OverlayVariantProps = VariantProps<typeof overlayVariants>;
