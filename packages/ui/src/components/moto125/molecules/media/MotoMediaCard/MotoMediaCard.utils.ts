import type { Moto } from "@moto125/domain-types";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { formatMotoPrice } from "../../../../../utils/formatMotoPrice.js";
import { catalogHref } from "../../../../../utils/catalog/searchParams.js";
import type { CatalogCardProps } from "../../catalog/CatalogCard/CatalogCard.type.js";

/** Price badge: hidden for discontinued motos, placeholder when unknown. */
export function motoPriceLabel(moto: Moto): string | undefined {
  if (!moto.active) return undefined;
  return moto.priece ? formatMotoPrice(moto.priece) : "---- €";
}

/** Map a moto to {@link CatalogCard} props (title "Brand Model", year suffix). */
export function motoCatalogCardProps(
  moto: Moto,
  hrefQuery: Record<string, string> = {},
  hideBrand = false,
): CatalogCardProps {
  const image = moto.images?.[0];
  const title =
    [moto.company?.name, moto.modelName].filter(Boolean).join(" ") ||
    moto.modelName;
  const year = moto.year != null ? String(moto.year) : undefined;
  const price = motoPriceLabel(moto);

  return {
    href: catalogHref(`/moto/${moto.moto125Id}`, hrefQuery),
    ariaLabel: [title, year, price].filter(Boolean).join(" — "),
    title: hideBrand ? moto.modelName : title,
    titleSuffix: year,
    imageUrl: mediaUrl(image?.url) ?? undefined,
    imageAlt: image?.alternativeText ?? moto.modelName,
    imageFit: "cover",
    badge: price,
    priceBadge: true,
  };
}
