import * as React from "react";
import type { CompareShowcaseMoto } from "../../../../../utils/compare/types.js";
import { compareMotoName } from "../../../../../utils/compare/catalog.js";
import { SHOWCASE_COLUMNS, SHOWCASE_TURN_MS } from "./CompareHome.constants.js";

/** Motos dealt to columns that change in turns. None with fewer than two. */
export function useShowcase(motos: readonly CompareShowcaseMoto[]) {
  const [turn, setTurn] = React.useState(0);
  const [held, hold] = React.useState(false);
  const count = Math.min(motos.length, SHOWCASE_COLUMNS);
  const moves = motos.length > count && !held;

  React.useEffect(() => {
    if (!moves) return;
    const timer = setInterval(() => {
      if (!document.hidden) setTurn((n) => n + 1);
    }, SHOWCASE_TURN_MS);
    return () => clearInterval(timer);
  }, [moves]);

  const columns = Array.from({ length: count > 1 ? count : 0 }, (_, column) => {
    const slides = motos
      .filter((_, i) => i % count === column)
      .map((moto) => ({
        id: moto.id,
        src: moto.cutout,
        name: compareMotoName(moto),
        logo: {
          name: moto.brand,
          src: moto.brandLogo,
          box: moto.brandLogoBox,
        },
      }));
    const changes = Math.floor((turn + count - 1 - column) / count);
    return { slides, current: changes % slides.length };
  });
  return { columns, hold };
}
