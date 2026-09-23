import { cva } from "class-variance-authority";

export const mediaCardVariants = cva(
  "group relative w-full h-full overflow-hidden flex flex-col",
  {
    variants: {
      variant: {
        elevation: "shadow-[var(--shadow-sm)] bg-[var(--color-surface)]",
        outlined: "border border-[var(--color-border)] bg-[var(--color-surface)]",
        flat: "",
      },
      layout: {
        media: "",
        logo: "rounded-2xl shadow-[var(--shadow-sm)] bg-[var(--color-surface)] transition-transform hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5",
      },
      size: {
        small: "",
        medium: "",
        large: "",
      },
    },
    defaultVariants: {
      variant: "flat",
      layout: "media",
      size: "medium",
    },
  },
);

export const mediaHeightBySize = {
  small: "clamp(140px, 18vw, 200px)",
  medium: "clamp(160px, 22vw, 240px)",
  large: "clamp(220px, 34vw, 360px)",
} as const;
