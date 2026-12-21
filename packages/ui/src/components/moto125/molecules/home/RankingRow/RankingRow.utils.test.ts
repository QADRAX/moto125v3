import { expect, it } from "vitest";
import { closeness } from "./RankingRow.utils.js";

it("places a figure between the first and the last, either way it counts", () => {
  expect(closeness(123, 123, 115)).toBe(100);
  expect(closeness(115, 123, 115)).toBe(40);
  expect(closeness(119, 123, 115)).toBe(70);
  // Less is better: weight.
  expect(closeness(135, 125, 145)).toBe(70);
  expect(closeness(108, 108, 108)).toBe(100);
});
