import { cva, type VariantProps } from "class-variance-authority";

export const buttonBaseVariants = cva(
  "inline-flex items-center justify-center bg-transparent border-0 p-0 m-0 font-inherit text-inherit cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border)] disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      focusRing: {
        dark: "focus-visible:ring-[var(--color-border)]",
        light: "focus-visible:ring-[var(--color-surface)]/70",
        primary: "focus-visible:ring-[var(--color-primary)]",
        /** Suppresses the default focus ring. */
        none: "",
      },
    },
    defaultVariants: {
      focusRing: "dark",
    },
  },
);

export type ButtonBaseVariantProps = VariantProps<typeof buttonBaseVariants>;
