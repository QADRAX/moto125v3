import type { ArticleContentBlock, Company, Moto } from "@moto125/domain-types";

export type ArticleContentProps = {
  blocks?: ArticleContentBlock[] | null;
  youtubeLink?: string | null;
  youtubeTitle?: string | null;
  motos?: Moto[] | null;
  companies?: Company[] | null;
  className?: string;
};
