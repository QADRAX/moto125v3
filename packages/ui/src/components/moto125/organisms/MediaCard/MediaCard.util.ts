import { cva } from "class-variance-authority";

export const mediaCardVariants = cva(
  "group relative w-full h-full overflow-hidden flex flex-col",
  {
    variants: {
      variant: {
        elevation: "shadow-[var(--shadow-sm)] bg-[var(--color-surface)]",
        outlined: "border border-[var(--color-border)] bg-[var(--color-surface)]",
        flat: "",
      },
      layout: {
        media: "",
        logo: "rounded-2xl shadow-[var(--shadow-sm)] bg-[var(--color-surface)] transition-transform hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5",
      },
      size: {
        small: "",
        medium: "",
        large: "",
      },
    },
    defaultVariants: {
      variant: "flat",
      layout: "media",
      size: "medium",
    },
  },
);

export const mediaCardLinkVariants = cva(
  "flex flex-col h-full no-underline text-inherit",
);

export const mediaCardMediaWrapVariants = cva(
  "relative w-full overflow-hidden",
  {
    variants: {
      layout: {
        media: "bg-[#eee]",
        logo: "flex h-32 items-center justify-center bg-neutral-100",
      },
    },
    defaultVariants: {
      layout: "media",
    },
  },
);

export const mediaCardImageVariants = cva(
  "transition-transform duration-300",
  {
    variants: {
      layout: {
        media: "h-full w-full object-cover group-hover:scale-[1.03]",
        logo: "max-h-[70%] w-auto object-contain group-hover:scale-[1.05]",
      },
    },
    defaultVariants: {
      layout: "media",
    },
  },
);

export const mediaCardBadgeVariants = cva("absolute top-2 left-2");

export const mediaCardBodyVariants = cva("", {
  variants: {
    layout: {
      media: "p-1 flex flex-col flex-1",
      logo: "p-4 text-center",
    },
  },
  defaultVariants: {
    layout: "media",
  },
});

export const mediaCardTitleVariants = cva("", {
  variants: {
    layout: {
      media:
        "mt-1 mb-2 font-heading font-bold uppercase leading-tight line-clamp-2 group-hover:text-[var(--color-primary)] transition-colors",
      logo: "m-0 text-base font-semibold tracking-tight",
    },
    size: {
      small: "",
      medium: "",
      large: "",
    },
  },
  compoundVariants: [
    { layout: "media", size: "large", class: "text-2xl" },
    { layout: "media", size: "medium", class: "text-lg" },
    { layout: "media", size: "small", class: "text-lg" },
  ],
  defaultVariants: {
    layout: "media",
    size: "medium",
  },
});

export const mediaCardMetaVariants = cva("", {
  variants: {
    layout: {
      media: "m-0 text-xs text-[#666]",
      logo: "mt-1 text-sm opacity-70 line-clamp-2",
    },
  },
  defaultVariants: {
    layout: "media",
  },
});

export const mediaHeightBySize = {
  small: "clamp(140px, 18vw, 200px)",
  medium: "clamp(160px, 22vw, 240px)",
  large: "clamp(220px, 34vw, 360px)",
} as const;
