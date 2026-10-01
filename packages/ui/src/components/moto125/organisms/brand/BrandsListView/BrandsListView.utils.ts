export const DEFAULT_BRAND_CATALOG_QUERY = {} as const;

export function brandModelCountLabel(
  count: number,
  noModels: string,
  modelCount: string,
  formatMessage: (template: string, vars: Record<string, string>) => string,
): string {
  if (count === 0) return noModels;
  return formatMessage(modelCount, { count: String(count) });
}
