import { cva, type VariantProps } from "class-variance-authority";

/** Visual variants only — interaction chrome lives on {@link ButtonBase}. */
export const buttonVariants = cva(
  "font-heading uppercase tracking-[var(--tracking-wide-1)] transition-colors",
  {
    variants: {
      variant: {
        contained: "border-0",
        outlined: "border bg-[var(--color-surface)]",
        text: "bg-transparent border-0",
        /** Main action of a screen: slanted box, white on the brand orange. */
        action:
          "-skew-x-12 border-0 bg-[var(--color-primary)] font-bold text-white hover:bg-[var(--color-primary-dark)]",
      },
      size: {
        small: "min-h-8 px-2.5 py-1 text-xs",
        medium: "min-h-10 px-4 py-2 text-sm",
        large: "min-h-12 px-5 py-3 text-base",
        icon: "h-10 w-10 !p-0",
      },
      /**
       * Color axis — styles live in `compoundVariants` (variant × color).
       * Empty strings here are required CVA slots, not missing styles.
       */
      color: {
        primary: "",
        inherit: "",
        default: "",
      },
    },
    compoundVariants: [
      {
        variant: "contained",
        color: "primary",
        class:
          "bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:brightness-95",
      },
      {
        variant: "contained",
        color: "default",
        class:
          "bg-[var(--color-heading)] text-white hover:bg-[var(--color-text)]",
      },
      {
        variant: "contained",
        color: "inherit",
        class: "bg-transparent text-inherit hover:bg-[var(--color-surface-2)]",
      },
      {
        variant: "outlined",
        color: "primary",
        class:
          "border-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-highlight)]/40",
      },
      {
        variant: "outlined",
        color: "default",
        class:
          "border-[var(--color-border-strong)] text-[var(--color-heading)] hover:bg-[var(--color-surface-2)]",
      },
      {
        variant: "outlined",
        color: "inherit",
        class:
          "border-current text-inherit hover:border-[var(--color-primary)]",
      },
      {
        variant: "text",
        color: "primary",
        class: "text-[var(--color-primary-text)] hover:underline",
      },
      {
        variant: "text",
        color: "default",
        class:
          "text-[var(--color-heading)] hover:text-[var(--color-primary-text)]",
      },
      {
        variant: "text",
        color: "inherit",
        class: "text-inherit hover:text-[var(--color-primary)]",
      },
    ],
    defaultVariants: {
      variant: "contained",
      size: "medium",
      color: "primary",
    },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
