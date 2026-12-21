/** Height of the lead story; the side ones split it in three. */
const LEAD_HEIGHT = "clamp(320px, 42vw, 640px)";

/** Media height + bottom scrim per featured size. */
export const FEATURED_SIZE_STYLES = {
  hero: {
    height: "clamp(260px, 45vw, 600px)",
    maxHeight: "70vh",
    gradient:
      "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.75) 100%)",
  },
  /** Lead story with the next ones stacked beside it, full width. */
  lead: {
    height: LEAD_HEIGHT,
    maxHeight: "none",
    gradient:
      "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.75) 100%)",
  },
  /** One of three stacked beside `lead`: together they are as tall as it. */
  side: {
    height: `max(130px, calc((${LEAD_HEIGHT} - 0.5rem) / 3))`,
    maxHeight: "none",
    gradient:
      "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.40) 40%, rgba(0,0,0,0.85) 100%)",
  },
  small: {
    height: "clamp(200px, 32vw, 360px)",
    maxHeight: "45vh",
    gradient:
      "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.80) 100%)",
  },
} as const;

/** Extra darkening on hover. */
export const FEATURED_HOVER_GRADIENT =
  "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.22) 50%, rgba(0,0,0,0.45) 100%)";
