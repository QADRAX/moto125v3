import { cva, type VariantProps } from "class-variance-authority";

export const logoBoxVariants = cva(
  "inline-flex shrink-0 items-center font-heading leading-none font-bold text-[var(--color-heading)]",
  {
    variants: {
      size: {
        sm: "h-5 w-10 text-xs md:h-[30px] md:w-[52px]",
        md: "h-8 w-16 text-sm",
        lg: "h-10 w-26 text-base",
      },
      centered: { true: "justify-center text-center", false: "" },
    },
    defaultVariants: { size: "md", centered: false },
  },
);

export type LogoBoxVariantProps = VariantProps<typeof logoBoxVariants>;
