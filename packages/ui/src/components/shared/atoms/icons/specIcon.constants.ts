const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;

/** Stroke paths on a 24×24 grid. */
export const SPEC_ICON_PATHS = {
  price: `M3 12V4h8l10 10-8 8z${circle(7.5, 8.5, 1.3)}`,
  speed: `M4 18a9 9 0 1 1 16 0m-8-4 4-5${circle(12, 14, 1.2)}`,
  acceleration: `${circle(12, 14, 7.5)}M12 14v-4M9.5 3h5M12 3v3.5`,
  consumption: "M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z",
  range: "M8 4 4 20M16 4l4 16M12 4v3M12 10.500v3M12 17v3",
  weight: `M6.500 9h11l2.500 11H4z${circle(12, 6, 2.7)}`,
  power:
    "M3 11v5M3 13.500h3M6 10h3l2-2h5v3h2.500v6H16l-2 2H9l-3-3zM21 11.500v5M18.500 14H21M10 5h5M12.500 5v3",
  torque: `M19 12a7 7 0 1 1-2.500-5.400M17 2.500v4.500h-4.500${circle(12, 12, 1.8)}`,
  displacement: `M7 4h10v6H7zM7 7h10M12 10v5M4 3v10M20 3v10${circle(12, 17.5, 2.5)}`,
  cooling:
    "M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500 12 7l2.500-2.500M9.500 19.500 12 17l2.500 2.500",
  gearbox: `M5 6v12M12 6v12M19 6v6M5 12h14${circle(5, 4.5, 1.5)}${circle(12, 4.5, 1.5)}${circle(19, 4.5, 1.5)}`,
  seat: "M3 8c4-1 6 2 10 1.500 3-.300 5-1.500 8-1v4H6c-2 0-3-2-3-4.500zM12 15v6M9.500 18.500 12 21l2.500-2.500",
  tank: "M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3.500 21h13M7.500 6.500h5v4h-5zM15 12h2v5a1.700 1.700 0 0 0 3.500 0V9L18 6.500",
  battery: "M3 7h15v10H3zM21 10.500v3M11 9l-2 3.500h3L10 15.500",
  length:
    "M3 6v12M21 6v12M5.500 12h13M8 9.500 5.500 12 8 14.500M16 9.500l2.500 2.500-2.500 2.500",
  wheelbase: `${circle(5.5, 15, 3)}${circle(18.5, 15, 3)}M5.500 8h13M5.500 6v4M18.500 6v4`,
  brake: `${circle(11.5, 12.5, 8)}${circle(11.5, 12.5, 2.5)}M17.500 4.500c2 1.500 3.500 4 3.500 7h-3`,
  tyre: `${circle(12, 12, 9)}${circle(12, 12, 5)}M12 3v4M12 17v4M3 12h4M17 12h4`,
  fork: "M8 3v8M16 3v8M6.500 5h11M6.500 11h3v7h-3zM14.500 11h3v7h-3zM8 18v3M16 18v3",
  article: "M5 4h14v17H5zM9 2.500h6v3H9zM8.500 13l2.500 2.500 4.500-5",
  add: "M12 4v16M4 12h16",
  share:
    "M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.700-5.700L12 7M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.700 5.700L12 17",
  compare: "M12 3v18M4 7h5M4 12h5M4 17h5M15 7h5M15 12h5M15 17h5",
  /** Models on sale. */
  moto: `${circle(5.5, 16, 3.5)}${circle(18.5, 16, 3.5)}M5.500 16l4-6h6l3 6M9.500 10 8.500 7H6.500M15.500 10l1.500-4h2.500`,
  /** Articles, news. */
  news: "M4 5h13v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM17 9h3v10a2 2 0 0 1-2 2M7.500 9h6M7.500 13h6M7.500 17h4",
  /** Checked, tested. */
  check: "M5 12.500 10 17.500 19 7",
  /** Page of a brand. */
  brand: `M3 6h18v12H3zM13 10h5M13 14h3${circle(8, 11, 2)}M5 16c.500-1.500 1.700-2.300 3-2.300s2.500.800 3 2.300`,
} as const;

export type SpecIconName = keyof typeof SPEC_ICON_PATHS;
