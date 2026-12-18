export const SORT_MENU_ICON_SIZE = 18;

export function optionDirection(
  value: string | undefined,
): "asc" | "desc" | "neutral" {
  if (!value) return "neutral";
  if (value.endsWith("-asc") || value === "name" || value === "title") {
    return "asc";
  }
  if (value.endsWith("-desc")) return "desc";
  return "neutral";
}
