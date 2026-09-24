import { cva, type VariantProps } from "class-variance-authority";

export const containerVariants = cva("mx-auto w-full", {
  variants: {
    variant: {
      default: "max-w-5xl px-4 py-8",
      page: "max-w-page px-4 sm:px-6",
      /** Page column with comfortable vertical padding (footer / dense blocks). */
      pageComfort: "max-w-page px-4 sm:px-6 py-6",
      wide: "max-w-screen-xl px-4",
      section: "mt-10",
      flush: "max-w-none px-0 py-0",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type ContainerVariantProps = VariantProps<typeof containerVariants>;
