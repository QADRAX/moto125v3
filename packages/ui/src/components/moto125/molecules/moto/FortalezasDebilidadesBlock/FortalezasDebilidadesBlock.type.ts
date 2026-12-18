import type { UiMessages } from "../../../../../messages/types.js";

/** Single pro or con row from CMS. */
export type FortalezaDebilidadItem = {
  id: number;
  value: string;
};

/** Copy for {@link FortalezasDebilidadesBlock} (`m.fortalezas`). */
export type FortalezasDebilidadesLabels = UiMessages["fortalezas"];

/**
 * Props for {@link FortalezasDebilidadesBlock}: side-by-side pros/contras table.
 */
export type FortalezasDebilidadesBlockOwnProps = {
  fortalezas?: FortalezaDebilidadItem[] | null;
  debilidades?: FortalezaDebilidadItem[] | null;
  /** Overrides `labels.title`. */
  title?: string;
  labels: FortalezasDebilidadesLabels;
};

export type FortalezasDebilidadesBlockProps =
  FortalezasDebilidadesBlockOwnProps;
