import type { CompareMoto } from "../src/utils/compare/types";
import { compareMotos } from "./compareMotos";

/**
 * Six invented rivals tested one by one: enough for a ranking.
 * The higher the number, the faster, heavier and dearer.
 */
export const rankedMotos: CompareMoto[] = Array.from({ length: 6 }, (_, i) => ({
  ...compareMotos[0]!,
  id: `910${i}`,
  brand: `Marca ${i}`,
  name: `N ${i}`,
  price: 3000 + i * 100,
  test: {
    ...compareMotos[0]!.test!,
    slug: `prueba-n${i}`,
    date: `2026-0${i + 1}-01`,
    maxSpeed: 100 + i,
    acc400: 20 - i / 10,
    weight: 130 + i,
  },
}));
