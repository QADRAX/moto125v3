import { cva } from "class-variance-authority";

export const headingVariants = cva(
  "font-heading text-[var(--color-heading)] tracking-[var(--tracking-wide-1)]",
  {
    variants: {
      level: {
        1: "text-4xl font-bold",
        2: "text-3xl font-bold",
        3: "text-2xl font-bold",
        4: "text-xl font-bold",
        5: "text-lg font-bold",
        6: "text-base font-bold",
      },
    },
    defaultVariants: {
      level: 2,
    },
  },
);

export const levelToTag = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6",
} as const;
