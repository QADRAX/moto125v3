import { cva, type VariantProps } from "class-variance-authority";

/** Visual variants only — interaction chrome lives on {@link ButtonBase}. */
export const buttonVariants = cva(
  "font-heading uppercase tracking-[var(--tracking-wide-1)] transition-colors",
  {
    variants: {
      variant: {
        contained:
          "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] border-0",
        outlined:
          "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-heading)] hover:border-[var(--color-primary)]",
        text: "bg-transparent border-0 text-[var(--color-heading)] hover:text-[var(--color-primary)]",
      },
      size: {
        small: "px-2 py-1 text-xs",
        medium: "px-3 py-2 text-sm",
        large: "px-4 py-3 text-base",
        icon: "h-10 w-10 !p-0",
      },
      color: {
        primary: "",
        inherit: "",
        default: "",
      },
    },
    defaultVariants: {
      variant: "contained",
      size: "medium",
      color: "primary",
    },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
