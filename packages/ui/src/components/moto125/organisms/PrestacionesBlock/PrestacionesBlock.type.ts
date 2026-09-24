import type { ArticlePrestaciones } from "@moto125/domain-types";

export type PrestacionesBlockProps = {
  prestaciones: ArticlePrestaciones | Record<string, string | undefined | null>;
  className?: string;
};
