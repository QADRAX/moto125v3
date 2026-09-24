import type * as React from "react";
import type { DeepPartial, UiMessages } from "../../messages/types.js";

export type UiLinkProps = React.ComponentProps<"a"> & { href: string };

export type UiContextValue = {
  Link: React.ComponentType<UiLinkProps>;
  messages: UiMessages;
};

export type UiProviderProps = {
  children: React.ReactNode;
  Link?: React.ComponentType<UiLinkProps>;
  /** Partial override of default Spanish UI messages (deep-merged). */
  messages?: DeepPartial<UiMessages>;
};
