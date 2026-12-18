import type * as React from "react";
import type { DeepPartial, UiMessages } from "../../messages/types.js";
import type { UiLinkProps } from "../../types/link.js";

export type { UiLinkProps } from "../../types/link.js";

/** Host navigation for query-string updates (defaults to hard assign). */
export type UiNavigate = (href: string) => void;

export type UiContextValue = {
  Link: React.ComponentType<UiLinkProps>;
  /** Soft navigation when available (e.g. Next.js `router.push`). */
  navigate: UiNavigate;
  messages: UiMessages;
};

export type UiProviderProps = {
  children: React.ReactNode;
  Link?: React.ComponentType<UiLinkProps>;
  /**
   * Optional host navigation. Defaults to `window.location.assign`.
   * Next apps should pass `(href) => router.push(href)`.
   */
  navigate?: UiNavigate;
  /** Partial override of default Spanish UI messages (deep-merged). */
  messages?: DeepPartial<UiMessages>;
};
