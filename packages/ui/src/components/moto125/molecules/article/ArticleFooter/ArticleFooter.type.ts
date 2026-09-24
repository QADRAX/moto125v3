import type { Article } from "@moto125/domain-types";

import type { SlotableComponentProps } from "../../../../../types/slots.js";

import type { ArticleFooterSlotMap } from "./ArticleFooter.styles.js";



/** Props for {@link ArticleFooter}: tag list under article content. */

export type ArticleFooterOwnProps = {

  article: Article;

  className?: string;

};



export type ArticleFooterProps = ArticleFooterOwnProps &

  SlotableComponentProps<ArticleFooterSlotMap>;



export type { Article };

