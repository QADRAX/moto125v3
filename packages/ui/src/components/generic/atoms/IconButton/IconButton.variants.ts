import { cva, type VariantProps } from "class-variance-authority";

export const iconButtonVariants = cva(
  "inline-flex items-center justify-center transition-colors focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
  {
    variants: {
      variant: {
        standard:
          "bg-transparent text-[var(--color-heading)] hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-black/20",
        ghost:
          "bg-transparent border-0 text-inherit hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-black/20",
        overlay:
          "rounded-full bg-white/95 text-black shadow-md hover:bg-white font-body normal-case",
      },
      size: {
        small: "h-8 w-8 !p-0",
        medium: "h-10 w-10 !p-0",
        large: "h-12 w-12 !p-0",
        /** Padding chrome for icon+label nav triggers. */
        comfortable: "px-3 py-1.5 h-auto w-auto gap-2",
      },
    },
    defaultVariants: {
      variant: "standard",
      size: "medium",
    },
  },
);

export type IconButtonVariantProps = VariantProps<typeof iconButtonVariants>;
