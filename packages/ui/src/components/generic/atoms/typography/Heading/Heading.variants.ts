import { cva } from "class-variance-authority";

/** Level sizes use `--text-*` theme tokens via arbitrary `text-[length:…]`. */
export const headingVariants = cva(
  "font-heading text-[var(--color-heading)] tracking-[var(--tracking-wide-1)] font-bold",
  {
    variants: {
      level: {
        1: "text-[length:var(--text-4xl)]",
        2: "text-[length:var(--text-3xl)]",
        3: "text-[length:var(--text-2xl)]",
        4: "text-[length:var(--text-xl)]",
        5: "text-[length:var(--text-lg)]",
        6: "text-[length:var(--text-base)]",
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
