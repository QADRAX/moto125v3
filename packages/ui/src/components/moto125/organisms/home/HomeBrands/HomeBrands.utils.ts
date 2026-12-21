import type { HomeBrand } from "./HomeBrands.type.js";

export const brandHref = ({ slug }: HomeBrand) => `/marcas/${slug}`;
