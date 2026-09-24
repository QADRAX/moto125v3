import type { Article, Company, Moto } from "@moto125/domain-types";
import featuredHero from "./data/articles/featured-hero.json";
import articleCardGrid from "./data/articles/card-grid.json";
import articleDetailFull from "./data/articles/detail-full.json";
import motoDetail from "./data/motos/detail-full.json";
import motoGrid from "./data/motos/grid-sample.json";
import brandDetail from "./data/brands/detail-full.json";
import brandGrid from "./data/brands/grid-sample.json";

export const articleFeaturedHero = featuredHero as Article;
export const articlesCardGrid = articleCardGrid as Article[];
export const articleDetailFullData = articleDetailFull as Article;
export const motoDetailFull = motoDetail as Moto;
export const motosGridSample = motoGrid as Moto[];
export const brandDetailFull = brandDetail as Company;
export const brandsGridSample = brandGrid as Company[];
