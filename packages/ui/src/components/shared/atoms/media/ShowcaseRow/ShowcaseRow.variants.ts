import { cva } from "class-variance-authority";

/** Two by two on phones, one row from `md`. */
export const showcaseRowVariants = cva("grid grid-cols-2 gap-y-6", {
  variants: {
    columns: { 2: "", 3: "md:grid-cols-3", 4: "md:grid-cols-4" },
  },
});

/** The old one leaves before the new one comes: names never overlap. */
export const showcaseSlideVariants = cva(
  "col-start-1 row-start-1 flex min-w-0 flex-col items-center gap-1 text-center transition-[opacity,translate]",
  {
    variants: {
      shown: {
        true: "opacity-100 delay-200 duration-500 ease-[var(--ease-out)]",
        false: "opacity-0 duration-200 motion-safe:translate-x-3",
      },
    },
  },
);
