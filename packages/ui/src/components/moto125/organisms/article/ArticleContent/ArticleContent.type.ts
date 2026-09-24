import type { ArticleContentBlock, Company, Moto } from "@moto125/domain-types";






/**

 * Props for {@link ArticleContent}: article body (CMS blocks, video, related motos/brands).

 */

export type ArticleContentOwnProps = {

  blocks?: ArticleContentBlock[] | null;

  youtubeLink?: string | null;

  youtubeTitle?: string | null;

  motos?: Moto[] | null;

  companies?: Company[] | null;

};



export type ArticleContentProps = ArticleContentOwnProps;

