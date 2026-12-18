"use client";

import { useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";

type Props = {
  id: string;
  html: string;
};

/**
 * Injects an inline script into the SSR HTML stream outside the React tree.
 * Avoids React 19's "Encountered a script tag while rendering React component" warning.
 */
export function InlineHeadScript({ id, html }: Props) {
  const done = useRef(false);
  useServerInsertedHTML(() => {
    if (done.current) return null;
    done.current = true;
    return (
      <script id={id} dangerouslySetInnerHTML={{ __html: html }} />
    );
  });
  return null;
}

type ExternalProps = {
  id: string;
  src: string;
  async?: boolean;
};

/** Same as {@link InlineHeadScript} for an external `src` script. */
export function ExternalHeadScript({ id, src, async = true }: ExternalProps) {
  const done = useRef(false);
  useServerInsertedHTML(() => {
    if (done.current) return null;
    done.current = true;
    return <script id={id} src={src} async={async} />;
  });
  return null;
}
