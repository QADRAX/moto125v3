"use client";

import { useImageReady } from "../../../../../hooks/useImageReady.js";
import { cn } from "../../../../../utils/cn.js";
import { logoBoxVariants } from "./LogoBox.variants.js";
import type { LogoBoxProps } from "./LogoBox.type.js";
import { logoSize } from "./LogoBox.utils.js";

/** Logo that always takes the same room; prints the name when there is none. */
export function LogoBox({
  name,
  src,
  size,
  box,
  centered = false,
  decorative = false,
  reveal = false,
}: LogoBoxProps) {
  const empty = decorative && !src;
  const { ready, imageProps } = useImageReady(src, reveal);
  return (
    <span
      className={cn(
        logoBoxVariants({ size, centered }),
        !ready && "ui-media-skeleton rounded-sm",
      )}
      aria-hidden={decorative || undefined}
    >
      {src && box ? (
        <svg
          viewBox={box.crop.join(" ")}
          style={logoSize(box.crop, size ?? undefined)}
          className="max-h-full max-w-full"
          {...(decorative ? {} : { role: "img", "aria-label": name })}
        >
          {decorative ? null : <title>{name}</title>}
          <image
            {...imageProps}
            href={src}
            width={box.size[0]}
            height={box.size[1]}
          />
        </svg>
      ) : src ? (
        <img
          {...imageProps}
          src={src}
          alt={decorative ? "" : name}
          title={decorative ? undefined : name}
          decoding="async"
          className={cn(
            "block h-full w-full object-contain",
            !centered && "object-left",
            imageProps.className,
          )}
        />
      ) : empty ? null : (
        <span className="block max-w-full overflow-hidden text-ellipsis">
          {name}
        </span>
      )}
    </span>
  );
}
