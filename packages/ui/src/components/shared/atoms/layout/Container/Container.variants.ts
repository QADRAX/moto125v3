import { cva, type VariantProps } from "class-variance-authority";

/**
 * Horizontal page columns.
 * - `page` / `pageComfort`: shell chrome (header, sticky dock, footer, pagination)
 * - `main`: primary page body (narrower than shell)
 * - `wide`: bleed sections (related carousels) between main and shell
 */
export const containerVariants = cva("mx-auto w-full", {
  variants: {
    variant: {
      default: "max-w-main px-4 py-8",
      page: "max-w-page px-4 sm:px-6",
      pageComfort: "max-w-page px-4 sm:px-6 py-6",
      main: "max-w-main px-4 sm:px-6 py-8",
      wide: "max-w-wide px-4 sm:px-6",
      section: "mt-10",
      flush: "max-w-none px-0 py-0",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type ContainerVariantProps = VariantProps<typeof containerVariants>;
