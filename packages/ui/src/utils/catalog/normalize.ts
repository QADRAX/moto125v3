import { slugify } from "../slugify.js";

/** Diacritic-insensitive lowercase for search matching. */
export function normalizeSearchText(value: string): string {
  return (value || "")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

/** Stable slug for marca / tipo / clase URL params. */
export function catalogSlug(value: string | null | undefined): string {
  if (!value) return "";
  return slugify(value);
}

export function parseCsvParam(raw: string | null | undefined): string[] {
  if (!raw?.trim()) return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function joinCsvParam(values: string[] | undefined): string | undefined {
  if (!values?.length) return undefined;
  return values.join(",");
}

export function parseOptionalInt(
  raw: string | null | undefined,
): number | undefined {
  if (raw == null || raw === "") return undefined;
  const n = Number(raw);
  return Number.isFinite(n) ? Math.trunc(n) : undefined;
}
