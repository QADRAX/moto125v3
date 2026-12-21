import { expect, it } from "vitest";
import { esMessages } from "../../messages/es.js";
import { motoTestStamp } from "./cardLinks.js";

it("seals only the motos we tested", () => {
  const tests = { "12": "prueba-serac" };
  const m = esMessages.catalog.cardLinks;
  expect(
    motoTestStamp({ moto125Id: "12" }, "Sérac 125", tests, m),
  ).toMatchObject({
    href: "/prueba-serac",
    label: "Probada",
  });
  expect(motoTestStamp({ moto125Id: "13" }, "Otra", tests, m)).toBeUndefined();
});
