import type { Moto } from "@moto125/domain-types";

export type MotoAlternativesGroup = {
  id: string;
  label: string;
  motos: Moto[];
  /** Full list of the group. */
  allHref?: string;
};

export type MotoAlternativesOwnProps = {
  /** Anchor id used by the page's section links. */
  id: string;
  /** Groups to choose from; empty ones are skipped. */
  groups: MotoAlternativesGroup[];
  /** Preserves inbound catalog filters on moto links. */
  hrefQuery?: Record<string, string>;
};

export type MotoAlternativesProps = MotoAlternativesOwnProps;
