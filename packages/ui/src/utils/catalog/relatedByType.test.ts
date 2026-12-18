import { describe, expect, it } from "vitest";
import type { Moto } from "@moto125/domain-types";
import { findRelatedByType } from "./filterMotos.js";

const moto = (documentId: string, patch: Partial<Moto> = {}) =>
  ({
    documentId,
    active: true,
    modelName: documentId,
    motoType: { documentId: "urbana" },
    ...patch,
  }) as Moto;

describe("findRelatedByType", () => {
  it("leaves out electric motos for a petrol one when asked", () => {
    const current = moto("cb", { engineType: "combustión" });
    const motos = [
      current,
      moto("petrol"),
      moto("electric", { engineType: "eléctrico" }),
      // Mislabelled in the API: only its ficha says it is electric.
      moto("mislabelled", {
        fichaTecnica: { electricEngine: { powerKW: 3 } },
      } as Partial<Moto>),
    ];
    const ids = (sameEngine: boolean) =>
      findRelatedByType(motos, current, { sameEngine }).map(
        (m) => m.documentId,
      );
    expect(ids(true)).toEqual(["petrol"]);
    expect(ids(false)).toHaveLength(3);
  });
});
