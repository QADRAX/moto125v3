import { Article, StrapiFile } from "@moto125/api-client";

export function mediaUrl(url?: string | null): string | null {
  if (!url) return null;
  if (/^https?:\/\//i.test(url)) return url;
  return null;
}

export function getThumbnailUrl(file: StrapiFile): string | null {
  const thumbnail = file.formats?.small?.url ?? null;
  if(thumbnail) return mediaUrl(thumbnail)
  return thumbnail;
}

export function absoluteUrl(base: string | null | undefined, path: string) {
  const b = (base ?? "").replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${b}${p}`;
}

export function toUpperCamelCase(input?: string | null): string {
  if (!input) return "";
  return input
    .toLowerCase()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/** Must match `@moto125/ui` slugify (catalog links/cards). */
export function slugify(input?: string | null): string {
  if (!input) return "";
  return input
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function matchesType(a: Article, typeFilter?: string): boolean {
  if (!typeFilter) return true;
  const name = a.articleType?.name ?? "";
  if (!name) return false;
  return slugify(name) === slugify(typeFilter);
}


export function isExternalUrl(url?: string | null): boolean {
  return !!url && /^https?:\/\//i.test(url);
}

export function resolveArticleHref(a: Article): string {
  const slug = a.slug ?? String(a.documentId ?? a.id ?? "");
  return `/${slug}`;
}

export function getImage(a: Article) {
  const c = a.coverImage ?? undefined;
  const url = mediaUrl(c?.url) ?? null;
  return {
    url,
    alt: c?.alternativeText ?? a.title ?? "Artículo",
    width: c?.width ?? undefined,
    height: c?.height ?? undefined,
  };
}

export function formatDate(value?: string | null) {
  if (!value) return "";
  const d = new Date(value);
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}
