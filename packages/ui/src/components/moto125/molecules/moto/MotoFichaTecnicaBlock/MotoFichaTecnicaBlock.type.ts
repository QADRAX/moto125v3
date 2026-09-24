import type { MotoFichaTecnica } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";

export type MotoFichaTecnicaBlockProps = {
  ficha?: MotoFichaTecnica | null;
  className?: string;
  sx?: Sx;
};
