import { cva, type VariantProps } from "class-variance-authority";

/** Phones: a rail that snaps and bleeds to the edges. From `sm`: a grid. */
export const snapGridVariants = cva(
  "ui-cascade no-scrollbar -mx-4 -my-2 grid snap-x snap-mandatory scroll-px-4 grid-flow-col overflow-x-auto overscroll-x-contain px-4 py-2 *:snap-start sm:m-0 sm:snap-none sm:auto-cols-auto sm:grid-flow-row sm:grid-rows-none sm:overflow-visible sm:p-0",
  {
    variants: {
      /** What each cell holds: it sets width, rows and columns. */
      cell: {
        card: "auto-cols-[78%] gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4",
        tile: "auto-cols-[44%] grid-rows-2 gap-2 sm:auto-rows-fr sm:grid-cols-4 lg:grid-cols-6 lg:gap-3",
        logo: "auto-cols-[31%] grid-rows-2 gap-2 sm:auto-rows-fr sm:grid-cols-4 lg:grid-cols-6 lg:gap-3",
      },
    },
    defaultVariants: { cell: "card" },
  },
);

export type SnapGridVariantProps = VariantProps<typeof snapGridVariants>;
