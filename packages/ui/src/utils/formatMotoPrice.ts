const priceFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

/** Format moto catalog price (`priece`) for UI. */
export function formatMotoPrice(priece: number): string {
  return priceFormatter.format(priece);
}
