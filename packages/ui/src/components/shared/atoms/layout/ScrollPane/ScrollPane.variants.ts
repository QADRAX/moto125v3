import { cva } from "class-variance-authority";

/** Ends that hide content fade out. */
export const scrollPaneVariants = cva(
  "overflow-y-auto overscroll-y-auto [scrollbar-width:thin] select-none",
  {
    variants: {
      fill: {
        true: "max-h-[30rem] md:absolute md:inset-0 md:max-h-none",
        false: "max-h-[30rem]",
      },
      before: { true: "", false: "" },
      after: { true: "", false: "" },
    },
    compoundVariants: [
      {
        before: true,
        after: false,
        class:
          "[mask-image:linear-gradient(to_bottom,transparent,black_2.5rem)]",
      },
      {
        before: false,
        after: true,
        class: "[mask-image:linear-gradient(to_top,transparent,black_2.5rem)]",
      },
      {
        before: true,
        after: true,
        class:
          "[mask-image:linear-gradient(to_bottom,transparent,black_2.5rem,black_calc(100%-2.5rem),transparent)]",
      },
    ],
    defaultVariants: { fill: false, before: false, after: false },
  },
);
