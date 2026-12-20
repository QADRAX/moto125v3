import type { UiMessages } from "../../../../../messages/types.js";
import type { CompareMoto } from "../../../../../utils/compare/types.js";

export type CompareMotoTraitsOwnProps = {
  moto: Pick<CompareMoto, "type" | "powertrain">;
  labels: Pick<
    UiMessages["compare"],
    "powertrain" | "typeHint" | "powertrainHint"
  >;
};

export type CompareMotoTraitsProps = CompareMotoTraitsOwnProps;
