import { cva, type VariantProps } from "class-variance-authority";

export const badgeVariants = cva(
  "inline-flex items-center font-heading uppercase tracking-[var(--tracking-wide-1)] text-xs",
  {
    variants: {
      variant: {
        filled: "px-2 py-1",
        outlined: "border px-2 py-1 bg-transparent",
        overlayChip:
          "select-none rounded-full bg-black/90 px-2 py-1 normal-case tracking-normal font-medium text-white",
      },
      /**
       * Color axis — paint comes from `compoundVariants` (variant × color).
       * Empty strings are CVA slots, not missing token bindings.
       */
      color: {
        primary: "",
        default: "",
        success: "",
        danger: "",
      },
    },
    compoundVariants: [
      {
        variant: "filled",
        color: "primary",
        class: "bg-[var(--color-primary)] text-white",
      },
      {
        variant: "filled",
        color: "default",
        class: "bg-[var(--color-surface-2)] text-[var(--color-heading)]",
      },
      {
        variant: "filled",
        color: "success",
        class: "bg-[var(--color-success)] text-white",
      },
      {
        variant: "filled",
        color: "danger",
        class: "bg-[var(--color-danger)] text-white",
      },
      {
        variant: "outlined",
        color: "primary",
        class: "border-[var(--color-primary)] text-[var(--color-primary)]",
      },
      {
        variant: "outlined",
        color: "default",
        class: "border-[var(--color-border)] text-[var(--color-heading)]",
      },
      {
        variant: "outlined",
        color: "success",
        class: "border-[var(--color-success)] text-[var(--color-success)]",
      },
      {
        variant: "outlined",
        color: "danger",
        class: "border-[var(--color-danger)] text-[var(--color-danger)]",
      },
    ],
    defaultVariants: {
      variant: "filled",
      color: "primary",
    },
  },
);

export type BadgeVariantProps = VariantProps<typeof badgeVariants>;
