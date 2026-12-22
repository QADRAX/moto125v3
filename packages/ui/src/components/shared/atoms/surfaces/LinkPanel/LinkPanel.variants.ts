import { cva, type VariantProps } from "class-variance-authority";

export const linkPanelVariants = cva(
  "group relative grid overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-inherit no-underline outline-none transition-[border-color,box-shadow] duration-200 hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-md)] focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]",
  {
    variants: {
      layout: { photo: "", logo: "" },
      withPicture: { true: "", false: "" },
    },
    compoundVariants: [
      {
        layout: "photo",
        withPicture: true,
        class: "sm:grid-cols-[1.15fr_1fr]",
      },
      {
        layout: "logo",
        withPicture: true,
        class: "grid-cols-[7rem_1fr] sm:grid-cols-[12rem_1fr]",
      },
    ],
    defaultVariants: { layout: "photo", withPicture: true },
  },
);

export const linkPanelPictureVariants = cva(
  "flex min-w-0 items-center justify-center overflow-hidden [&>*]:transition-transform [&>*]:duration-300 [&>*]:ease-out motion-safe:group-hover:[&>*]:scale-[1.03]",
  {
    variants: {
      layout: {
        photo: "p-4 pb-0 sm:pb-4 sm:pr-0",
        logo: "border-r border-[var(--color-border)] p-4 sm:p-6",
      },
    },
    defaultVariants: { layout: "photo" },
  },
);

export type LinkPanelVariantProps = VariantProps<typeof linkPanelVariants>;
