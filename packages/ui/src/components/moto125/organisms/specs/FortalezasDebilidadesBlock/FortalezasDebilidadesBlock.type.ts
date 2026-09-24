/** Single pro or con row from CMS. */
export type FortalezaDebilidadItem = {
  id: number;
  value: string;
};

/**
 * Props for {@link FortalezasDebilidadesBlock}: side-by-side pros/contras table.
 */
export type FortalezasDebilidadesBlockProps = {
  fortalezas?: FortalezaDebilidadItem[] | null;
  debilidades?: FortalezaDebilidadItem[] | null;
  title?: string;
  className?: string;
};
