"use client";

import * as React from "react";
import { ActionDock } from "../../../../generic/molecules/layout/ActionDock/ActionDock.js";
import { FloatingMediaPlayer } from "../../../../generic/molecules/media/FloatingMediaPlayer/FloatingMediaPlayer.js";
import type { FloatingMediaPlayerMode } from "../../../../generic/molecules/media/FloatingMediaPlayer/FloatingMediaPlayer.type.js";
import { YouTubeEmbed } from "../../../../generic/molecules/media/YouTubeEmbed/YouTubeEmbed.js";
import { IconButton } from "../../../../generic/atoms/actions/IconButton/IconButton.js";
import { YouTubeIcon } from "../../../../generic/atoms/icons/YouTubeIcon.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import {
  ArticleDockMark,
  ARTICLE_DOCK_MARK_TRIGGER_STYLE,
} from "../ArticleDockMark/ArticleDockMark.js";
import { ArticleDockEntityChip } from "../ArticleDockEntityChip/ArticleDockEntityChip.js";
import type { ArticleWatchDockProps } from "./ArticleWatchDock.type.js";

/**
 * Article bottom ActionDock: YouTube toggle (leading) + one brand menu each (trailing).
 * Expects a slim precomputed {@link ArticleWatchDockData} payload (redirects only).
 */
export function ArticleWatchDock({
  data,
  labels,
  visible = true,
  contentVisible = true,
}: ArticleWatchDockProps) {
  const [mode, setMode] = React.useState<FloatingMediaPlayerMode>("dismissed");
  const videoOpen = mode !== "dismissed";
  const hasVideo = Boolean(data.youtubeLink?.trim());
  const brands = data.brands ?? [];
  const hasTrailing = brands.length > 0;

  if (!hasVideo && !hasTrailing) return null;

  return (
    <ActionDock
      visible={visible}
      contentVisible={contentVisible}
      slotProps={{
        root: {
          "data-article-dock-brands":
            brands.length > 1 ? ("multi" as const) : ("single" as const),
        },
        trailing: {
          overflow: "visible" as const,
          style: { overflow: "visible" },
        },
        row: {
          overflow: "visible" as const,
          style: { overflow: "visible" },
        },
      }}
      leading={
        hasVideo ? (
          <>
            <IconButton
              type="button"
              variant="ghost"
              size="comfortable"
              active={videoOpen}
              aria-label={labels.toggleVideo}
              title={labels.toggleVideo}
              aria-pressed={videoOpen}
              onClick={() =>
                setMode((current) =>
                  current === "dismissed" ? "docked" : "dismissed",
                )
              }
              sx={{ color: "heading", overflow: "visible", bg: "transparent" }}
              style={ARTICLE_DOCK_MARK_TRIGGER_STYLE}
            >
              <ArticleDockMark label={labels.toggleVideo} variant="icon">
                <YouTubeIcon size={22} />
              </ArticleDockMark>
            </IconButton>
            {videoOpen ? (
              <FloatingMediaPlayer
                mode={mode}
                onModeChange={setMode}
                storageKey={data.storageKey}
                labels={{
                  close: labels.closeVideo,
                  drag: labels.dragVideo,
                  resize: labels.resizeVideo,
                }}
                media={
                  <YouTubeEmbed
                    src={data.youtubeLink!}
                    title={data.youtubeTitle ?? labels.toggleVideo}
                  />
                }
              />
            ) : null}
          </>
        ) : null
      }
      trailing={
        hasTrailing ? (
          <Stack
            direction="row"
            align="end"
            nowrap
            data-action-dock-brands=""
            style={{ overflow: "visible" }}
          >
            {brands.map((brand) => (
              <ArticleDockEntityChip
                key={brand.key}
                title={brand.title}
                imageUrl={brand.imageUrl}
                imageAlt={brand.imageAlt}
                exclusiveId={`article-watch-brand-${brand.key}`}
                groups={brand.groups}
              />
            ))}
          </Stack>
        ) : null
      }
    />
  );
}
