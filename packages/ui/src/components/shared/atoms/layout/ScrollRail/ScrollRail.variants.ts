import { cva } from "class-variance-authority";

/** Swiped by touch: no scrollbar, the cut side fades out instead. */
export const scrollRailVariants = cva(
  "no-scrollbar flex cursor-grab touch-pan-x gap-1 overflow-x-auto overscroll-x-contain scroll-smooth pr-3 select-none active:cursor-grabbing motion-reduce:scroll-auto sm:pr-5 [&_img]:pointer-events-none [&_svg]:pointer-events-none",
  {
    variants: {
      before: { true: "", false: "" },
      after: { true: "", false: "" },
    },
    compoundVariants: [
      {
        before: true,
        after: true,
        class:
          "[mask-image:linear-gradient(to_right,transparent,#000_40px,#000_calc(100%-40px),transparent)]",
      },
      {
        before: true,
        after: false,
        class: "[mask-image:linear-gradient(to_right,transparent,#000_40px)]",
      },
      {
        before: false,
        after: true,
        class: "[mask-image:linear-gradient(to_left,transparent,#000_40px)]",
      },
    ],
  },
);

/** Only where there is a mouse: touch swipes and the keyboard tabs. */
export const scrollRailArrowVariants = cva(
  "absolute inset-y-0 hidden w-8 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-[var(--color-muted)] hover:text-[var(--color-primary-text)] [@media(hover:hover)_and_(pointer:fine)]:flex",
  { variants: { side: { before: "left-0", after: "right-0" } } },
);
