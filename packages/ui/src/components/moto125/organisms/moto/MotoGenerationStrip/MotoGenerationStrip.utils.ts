import type { Moto } from "@moto125/domain-types";

/** "Euro 5plus" is how the API spells Euro 5+. */
export function normativaLabel(moto: Moto): string | undefined {
  return moto.normativa === "Euro 5plus"
    ? "Euro 5+"
    : (moto.normativa ?? undefined);
}

/** Current + sibling generations, newest year first. */
export function sortGenerations(current: Moto, generations: Moto[]): Moto[] {
  return [current, ...generations].sort(
    (a, b) => (b.year ?? 0) - (a.year ?? 0),
  );
}

/** "2021 · Euro 5+"; falls back to the model name. */
export function generationLabel(moto: Moto): string {
  const label = [moto.year, normativaLabel(moto)].filter(Boolean).join(" · ");
  return label || (moto.fullName ?? moto.modelName ?? "");
}
