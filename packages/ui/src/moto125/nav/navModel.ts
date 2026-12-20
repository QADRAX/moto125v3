import { esMessages } from "../../messages/es.js";
import { COMPARE_PATH } from "../../utils/compare/url.js";

export type NavMenuLink = {
  key: string;
  label: string;
  href: string;
};

export type NavMenuItem =
  | { key: string; label: string; href: string; children?: undefined }
  | { key: string; label: string; href?: undefined; children: NavMenuLink[] };

export type ArticleTypeNavInput = {
  id?: number | string | null;
  documentId?: string | null;
  name?: string | null;
};

/** Primary site nav: Comparador, Motos, Marcas, Artículos (flat links). */
export function buildPrimaryNav(): NavMenuItem[] {
  return [
    { key: "comparador", label: esMessages.nav.comparador, href: COMPARE_PATH },
    { key: "motos", label: esMessages.nav.motos, href: "/motos" },
    { key: "marcas", label: esMessages.nav.marcas, href: "/marcas" },
    { key: "articulos", label: esMessages.nav.articulos, href: "/articulos" },
  ];
}

/**
 * @deprecated Prefer {@link buildPrimaryNav}. Article types are selected via
 * ArticlesListView scope menu, not the site header.
 */
export function buildNavFromArticleTypes(
  _types: ArticleTypeNavInput[] = [],
): NavMenuItem[] {
  return buildPrimaryNav();
}
