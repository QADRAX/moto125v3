export type FortalezaDebilidadItem = {
  id: number;
  value: string;
};

export type FortalezasDebilidadesBlockProps = {
  fortalezas?: FortalezaDebilidadItem[] | null;
  debilidades?: FortalezaDebilidadItem[] | null;
  title?: string;
  className?: string;
};
