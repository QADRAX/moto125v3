import { cva } from "class-variance-authority";

export const featuredMediaCardLinkVariants = cva(
  "group relative block hover-primary focus-primary",
);

export const featuredMediaCardCaptionVariants = cva(
  "absolute inset-x-0 bottom-0 transform-gpu transition-transform duration-300 group-hover:translate-x-1 sm:group-hover:translate-x-2",
  {
    variants: {
      size: {
        hero: "p-4 sm:p-6",
        small: "p-3 sm:p-4",
      },
    },
    defaultVariants: {
      size: "hero",
    },
  },
);

export const featuredMediaCardTitleVariants = cva("m-0", {
  variants: {
    size: {
      hero:
        "font-heading font-bold text-white text-2xl sm:text-3xl md:text-4xl leading-tight uppercase line-clamp-2 drop-shadow",
      small:
        "font-heading font-bold text-white text-xl sm:text-xl leading-snug uppercase line-clamp-2",
    },
  },
  defaultVariants: {
    size: "hero",
  },
});

export const featuredMediaCardMetaVariants = cva("mt-1 flex items-center m-0", {
  variants: {
    size: {
      hero: "text-white/85 text-sm",
      small: "text-white/85 text-xs",
    },
  },
  defaultVariants: {
    size: "hero",
  },
});

export const featuredMediaCardBadgeVariants = cva("inline-block", {
  variants: {
    size: {
      hero:
        "bg-[var(--color-primary)] text-white text-xs font-bold uppercase tracking-wide px-2 py-1 mb-2 ml-2",
      small:
        "bg-[var(--color-primary)] text-white text-[10px] sm:text-xs font-semibold uppercase tracking-wide px-2 py-0.5 ml-2",
    },
  },
  defaultVariants: {
    size: "hero",
  },
});

export const featuredSizeStyles = {
  hero: {
    height: "clamp(260px, 45vw, 600px)",
    maxHeight: "70vh",
    gradient:
      "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.75) 100%)",
  },
  small: {
    height: "clamp(200px, 32vw, 360px)",
    maxHeight: "45vh",
    gradient:
      "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.80) 100%)",
  },
} as const;

export const darkenHoverGradient =
  "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.22) 50%, rgba(0,0,0,0.45) 100%)";
