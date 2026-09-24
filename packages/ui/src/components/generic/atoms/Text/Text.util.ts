import { cva } from "class-variance-authority";

export const textVariants = cva("font-body", {
  variants: {
    variant: {
      body: "text-base text-[var(--color-text)]",
      muted: "text-base text-[var(--color-muted)]",
      caption: "text-sm text-[var(--color-muted)]",
      prose: "my-4 text-base leading-relaxed text-[var(--color-text)]",
      onDark: "text-white",
      onDarkMuted: "text-white/90",
      onDarkSoft: "text-white/80",
      onDarkFaint: "text-white/85",
      lightboxCaption: "mt-3 text-center text-white/80",
      brand: "font-heading font-bold text-[var(--color-heading)]",
      brandBar: "font-heading font-bold text-lg text-[var(--color-heading)]",
      heroTitle:
        "m-0 font-heading font-bold text-white text-2xl sm:text-3xl md:text-4xl leading-tight uppercase drop-shadow",
      heroMeta:
        "mt-2 m-0 text-white/90 text-[13px] sm:text-sm flex flex-wrap items-center gap-2",
      sectionAction:
        "shrink-0 text-xs sm:text-sm font-heading uppercase hover-primary focus-primary",
      specLabel: "m-0 text-[10px] uppercase tracking-wide",
      specValue: "mt-1 mb-0 text-base font-semibold",
      italicNote: "my-2 text-sm italic text-[var(--color-muted)]",
      emphasis: "m-0 font-semibold text-[var(--color-heading)]",
      breadcrumbs: "text-sm",
      filterLabel: "text-sm",
    },
  },
  defaultVariants: {
    variant: "body",
  },
});
