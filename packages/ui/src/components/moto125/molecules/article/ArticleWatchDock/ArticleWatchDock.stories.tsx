"use client";

import type { Meta, StoryObj } from "@storybook/react";
import { ArticleWatchDock } from "./ArticleWatchDock";
import { Box } from "../../../../generic/atoms/layout/Box/Box";
import { esMessages } from "../../../../../messages/es";
import { buildArticleWatchDockData } from "./ArticleWatchDock.utils";
import {
  brandDetailFull,
  motoDetailFull,
} from "@moto125/ui-fixtures/loaders";

const meta: Meta<typeof ArticleWatchDock> = {
  title: "Moto125/Molecules/Article/ArticleWatchDock",
  component: ArticleWatchDock,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof ArticleWatchDock>;

const dockLabels = {
  toggleVideo: esMessages.article.watchToggleVideo,
  closeVideo: esMessages.article.watchCloseVideo,
  dragVideo: esMessages.article.watchDragVideo,
  resizeVideo: esMessages.article.watchResizeVideo,
};

const buildLabels = {
  brandFicha: esMessages.article.watchBrandFicha,
  brandArticles: esMessages.article.watchBrandArticles,
  motoFicha: esMessages.article.watchMotoFicha,
  motoArticles: esMessages.article.watchMotoArticles,
};

export const VideoBrandMoto: Story = {
  render: () => {
    const data = buildArticleWatchDockData({
      article: {
        id: 1,
        slug: "demo",
        title: "Demo article",
        youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        relatedCompanies: [brandDetailFull],
        relatedMotos: [motoDetailFull],
      },
      labels: buildLabels,
    });

    return (
      <Box style={{ minHeight: "100vh" }} p="md">
        <p>YouTube + brand marks share dock chrome; menu opens upward.</p>
        {data ? <ArticleWatchDock data={data} labels={dockLabels} /> : null}
      </Box>
    );
  },
};

export const MultiBrand: Story = {
  render: () => {
    const secondBrand = {
      ...brandDetailFull,
      id: (brandDetailFull.id ?? 1) + 99,
      documentId: `${brandDetailFull.documentId ?? "brand"}-b`,
      name: "Yamaha",
    };
    const secondMoto = {
      ...motoDetailFull,
      id: (motoDetailFull.id ?? 1) + 99,
      documentId: `${motoDetailFull.documentId ?? "moto"}-b`,
      moto125Id: "2002",
      modelName: "MT-125",
      fullName: "Yamaha MT-125",
      company: secondBrand,
    };
    const data = buildArticleWatchDockData({
      article: {
        id: 2,
        slug: "multi-brand",
        title: "Multi brand article",
        youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        relatedCompanies: [brandDetailFull, secondBrand],
        relatedMotos: [
          { ...motoDetailFull, company: brandDetailFull },
          secondMoto,
        ],
      },
      labels: buildLabels,
    });

    return (
      <Box style={{ minHeight: "100vh" }} p="md">
        <p>One button per brand; motos nested under matching brand menus.</p>
        {data ? <ArticleWatchDock data={data} labels={dockLabels} /> : null}
      </Box>
    );
  },
};
