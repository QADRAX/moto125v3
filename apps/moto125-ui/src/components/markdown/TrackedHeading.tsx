"use client";

import { useGAEvent } from "@/hooks/useGAEvent";
import { useVisibilityOnce } from "@/hooks/useVisibilityOnce";
import * as React from "react";

type Level = "h1" | "h2" | "h3" | "h4" | "h5";

type Props = React.HTMLAttributes<HTMLHeadingElement> & {
  as: Level;
  /** Depth in the article outline, when it differs from the tag's. */
  outlineLevel?: number;
};

export default function TrackedHeading({
  as,
  outlineLevel,
  children,
  ...rest
}: Props) {
  const { trackEvent } = useGAEvent();

  const onSeen = React.useCallback(() => {
    const text =
      typeof children === "string"
        ? children
        : (rest as any)?.["data-text"] ?? "";
    trackEvent("heading_view", {
      level: outlineLevel ? `h${outlineLevel}` : as,
      heading_text: text,
    });
  }, [as, outlineLevel, children, rest, trackEvent]);

  const ref = useVisibilityOnce<HTMLHeadingElement>(onSeen);

  const Tag = as;
  return (
    <Tag
      ref={ref}
      {...rest}
      data-outline-level={outlineLevel}
      data-text={typeof children === "string" ? children : undefined}
    >
      {children}
    </Tag>
  );
}
