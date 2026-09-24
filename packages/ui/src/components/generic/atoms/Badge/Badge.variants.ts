import { cva } from "class-variance-authority";

export const badgeVariants = cva(
  "inline-flex items-center font-heading uppercase tracking-[var(--tracking-wide-1)] text-xs",
  {
    variants: {
      variant: {
        filled: "bg-[var(--color-primary)] text-white px-2 py-1",
        outlined:
          "border border-[var(--color-border)] text-[var(--color-heading)] px-2 py-1",
      },
      color: {
        primary: "",
        default: "",
        success: "bg-emerald-600 text-white",
        danger: "bg-rose-600 text-white",
      },
    },
    defaultVariants: {
      variant: "filled",
      color: "primary",
    },
  },
);
