export const featuredPresets = {
  hero: {
    overlayPadding: "p-4 sm:p-6",
    titleClass:
      "font-heading font-bold text-white text-2xl sm:text-3xl md:text-4xl leading-tight uppercase line-clamp-2 drop-shadow",
    badgeClass:
      "inline-block bg-[var(--color-primary)] text-white text-xs font-bold uppercase tracking-wide px-2 py-1 mb-2 ml-2",
    dateClass: "text-white/85 text-sm",
    height: "clamp(260px, 45vw, 600px)",
    maxHeight: "70vh",
    gradient:
      "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.75) 100%)",
  },
  small: {
    overlayPadding: "p-3 sm:p-4",
    titleClass:
      "font-heading font-bold text-white text-xl sm:text-xl leading-snug uppercase line-clamp-2",
    badgeClass:
      "inline-block bg-[var(--color-primary)] text-white text-[10px] sm:text-xs font-semibold uppercase tracking-wide px-2 py-0.5 ml-2",
    dateClass: "text-white/85 text-xs",
    height: "clamp(200px, 32vw, 360px)",
    maxHeight: "45vh",
    gradient:
      "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.80) 100%)",
  },
} as const;

export const darkenHoverGradient =
  "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.22) 50%, rgba(0,0,0,0.45) 100%)";
