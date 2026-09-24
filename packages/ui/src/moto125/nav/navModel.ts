import { esMessages } from "../../messages/es.js";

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

function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toUpperCamelCase(input?: string | null): string {
  if (!input) return "";
  return input
    .toLowerCase()
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function buildNavFromArticleTypes(
  types: ArticleTypeNavInput[] = [],
): NavMenuItem[] {
  const articles: NavMenuLink[] = [
    { key: "all", label: esMessages.nav.allArticles, href: "/articulos" },
    ...types.map((t) => {
      const name = t.name ?? "";
      return {
        key: String(t.documentId ?? t.id ?? slugify(name)),
        label: toUpperCamelCase(name),
        href: `/articulos/tipo/${slugify(name)}`,
      };
    }),
  ];

  return [
    { key: "motos", label: esMessages.nav.motos, href: "/motos" },
    { key: "marcas", label: esMessages.nav.marcas, href: "/marcas" },
    { key: "articulos", label: esMessages.nav.articulos, children: articles },
  ];
}
