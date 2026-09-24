import type { Moto, MotoType } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";

export type BrandMotoSectionsProps = {
  motos?: Moto[] | null;
  motoTypes?: MotoType[] | null;
  title?: string;
  defaultActiveOnly?: boolean;
  className?: string;
  sx?: Sx;
};
