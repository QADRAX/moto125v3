/**
 * Build `fixtures/mirror.min.json` from a full content-cache snapshot.
 *
 * Source (first hit):
 *   1. packages/ui/fixtures/mirror.json
 *   2. apps/moto125-ui/.cache/mirror.json
 *
 * Usage: node packages/ui/scripts/slice-mirror.mjs
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = resolve(root, "../..");
const outPath = resolve(root, "fixtures/mirror.min.json");

const sources = [
  resolve(root, "fixtures/mirror.json"),
  resolve(repoRoot, "apps/moto125-ui/.cache/mirror.json"),
];

const source = sources.find((p) => existsSync(p));
if (!source) {
  console.error("No mirror found. Tried:\n" + sources.map((s) => `  - ${s}`).join("\n"));
  process.exit(1);
}

console.log("reading", source);
const mirror = JSON.parse(readFileSync(source, "utf8"));
const { articles, motos, companies, taxonomies, pages, config } = mirror.data;

const bySlug = Object.fromEntries(articles.map((a) => [a.slug, a]));
const motoById = Object.fromEntries(motos.map((m) => [m.id, m]));
const companyById = Object.fromEntries(companies.map((c) => [c.id, c]));

function slimMedia(m) {
  if (!m || typeof m !== "object") return m;
  if (Array.isArray(m)) return m.map(slimMedia);
  const { formats, provider_metadata, previewUrl, caption, ...rest } = m;
  return rest;
}

function slimArticle(a, { keepContent }) {
  return {
    ...a,
    coverImage: slimMedia(a.coverImage),
    content: keepContent ? a.content : [],
    relatedMotos: (a.relatedMotos || []).map((m) => ({
      id: m.id,
      documentId: m.documentId,
      modelName: m.modelName,
      fullName: m.fullName,
      moto125Id: m.moto125Id,
      active: m.active,
      priece: m.priece,
      images: (m.images || []).slice(0, 1).map(slimMedia),
      company: m.company
        ? {
            id: m.company.id,
            name: m.company.name,
            documentId: m.company.documentId,
          }
        : m.company,
    })),
    relatedCompanies: (a.relatedCompanies || []).map((c) => ({
      id: c.id,
      documentId: c.documentId,
      name: c.name,
      active: c.active,
      image: slimMedia(c.image),
    })),
  };
}

function slimMoto(m) {
  return {
    ...m,
    images: (m.images || []).slice(0, 3).map(slimMedia),
    company: m.company
      ? {
          id: m.company.id,
          name: m.company.name,
          documentId: m.company.documentId,
          active: m.company.active,
          image: slimMedia(m.company.image),
        }
      : m.company,
  };
}

function slimCompany(c) {
  return { ...c, image: slimMedia(c.image) };
}

const detailSlug = "728-comparativa-3-scooters-kymco";
const featuredSlug = "prueba-scooter-polivalente-compacto-zontes-125x";
const detail = bySlug[detailSlug];
const featured = bySlug[featuredSlug];
if (!detail || !featured) {
  console.error("Expected curated slugs missing from mirror", {
    detail: Boolean(detail),
    featured: Boolean(featured),
  });
  process.exit(1);
}

const pruebas = articles
  .filter(
    (a) =>
      a.visible &&
      a.coverImage &&
      a.articleType?.name === "PRUEBAS" &&
      a.slug !== featuredSlug,
  )
  .slice(0, 4);
const actualidad = articles
  .filter(
    (a) => a.visible && a.coverImage && a.articleType?.name === "ACTUALIDAD",
  )
  .slice(0, 4);
const comparativas = articles
  .filter(
    (a) =>
      a.visible &&
      a.coverImage &&
      a.articleType?.name === "COMPARATIVAS" &&
      a.slug !== detailSlug,
  )
  .slice(0, 2);

const articleMap = new Map();
articleMap.set(featured.id, slimArticle(featured, { keepContent: false }));
articleMap.set(detail.id, slimArticle(detail, { keepContent: true }));
for (const a of [...pruebas, ...actualidad, ...comparativas]) {
  if (!articleMap.has(a.id)) {
    articleMap.set(a.id, slimArticle(a, { keepContent: false }));
  }
}

const motoMap = new Map();
const companyMap = new Map();

function addMoto(ref) {
  const full = motoById[ref.id] || ref;
  if (!full?.id) return;
  motoMap.set(full.id, slimMoto(full));
  if (full.company?.id) addCompany(full.company);
}
function addCompany(ref) {
  const full = companyById[ref.id] || ref;
  if (!full?.id) return;
  companyMap.set(full.id, slimCompany(full));
}

for (const a of [detail, featured, ...pruebas, ...actualidad, ...comparativas]) {
  for (const m of a.relatedMotos || []) addMoto(m);
  for (const c of a.relatedCompanies || []) addCompany(c);
}

const adx = motos.find((m) => String(m.moto125Id) === "1160");
if (adx) addMoto(adx);

for (const m of motos.filter((m) => m.active && m.images?.length).slice(0, 10)) {
  addMoto(m);
}
for (const c of companies
  .filter((c) => c.active !== false && c.image)
  .slice(0, 8)) {
  addCompany(c);
}
for (const c of companies.filter((c) =>
  /Kymco|QJ Motor|Zontes|SYM|Yamaha/i.test(c.name || ""),
)) {
  addCompany(c);
}

const min = {
  version: mirror.version ?? "fixture-min",
  generatedAt: mirror.generatedAt,
  data: {
    articles: [...articleMap.values()],
    motos: [...motoMap.values()],
    companies: [...companyMap.values()],
    taxonomies: {
      articleTypes: taxonomies.articleTypes,
      motoTypes: taxonomies.motoTypes,
      motoClasses: taxonomies.motoClasses,
    },
    pages: {
      home: pages?.home,
      ofertas: pages?.ofertas,
      aboutUs: pages?.aboutUs,
    },
    config,
  },
};

writeFileSync(outPath, JSON.stringify(min));
console.log("wrote", outPath, {
  kb: (Buffer.byteLength(JSON.stringify(min)) / 1024).toFixed(1),
  articles: min.data.articles.length,
  motos: min.data.motos.length,
  companies: min.data.companies.length,
});
