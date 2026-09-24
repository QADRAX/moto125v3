import { cva } from "class-variance-authority";

export const headingVariants = cva(
  "font-heading text-[var(--color-heading)] tracking-[var(--tracking-wide-1)]",
  {
    variants: {
      level: {
        1: "",
        2: "",
        3: "",
        4: "",
        5: "",
        6: "",
      },
      /** `prose` = article markdown headings (spacing + sizes). */
      context: {
        default: "",
        prose: "scroll-mt-24",
        /** Compact title inside SectionHeader bar. */
        sectionHeader: "",
      },
    },
    compoundVariants: [
      { context: "default", level: 1, class: "text-4xl font-bold" },
      { context: "default", level: 2, class: "text-3xl font-bold" },
      { context: "default", level: 3, class: "text-2xl font-bold" },
      { context: "default", level: 4, class: "text-xl font-bold" },
      { context: "default", level: 5, class: "text-lg font-bold" },
      { context: "default", level: 6, class: "text-base font-bold" },
      { context: "prose", level: 1, class: "mt-6 text-3xl font-bold" },
      { context: "prose", level: 2, class: "mt-6 text-2xl font-bold" },
      { context: "prose", level: 3, class: "mt-6 text-xl font-bold" },
      { context: "prose", level: 4, class: "mt-4 text-lg font-semibold" },
      { context: "prose", level: 5, class: "mt-4 text-base font-semibold" },
      { context: "prose", level: 6, class: "mt-4 text-sm font-semibold" },
      {
        context: "sectionHeader",
        level: 2,
        class: "m-0 text-lg font-bold uppercase",
      },
    ],
    defaultVariants: {
      level: 2,
      context: "default",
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
