import type { ArticlePrestaciones } from "@moto125/domain-types";

/**
 * Props for {@link PrestacionesBlock}: moto125 bench-test metrics table/cards.
 */
export type PrestacionesBlockProps = {
  prestaciones: ArticlePrestaciones | Record<string, string | undefined | null>;
  className?: string;
};
