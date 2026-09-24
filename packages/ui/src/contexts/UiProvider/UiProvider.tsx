"use client";

import * as React from "react";
import { esMessages } from "../../messages/es.js";
import { mergeMessages } from "../../messages/merge.js";
import type { UiMessages } from "../../messages/types.js";
import type { UiContextValue, UiLinkProps, UiProviderProps } from "./UiProvider.type.js";

const defaultLink = React.forwardRef<HTMLAnchorElement, UiLinkProps>(
  function DefaultLink({ href, children, ...rest }, ref) {
    return (
      <a ref={ref} href={href} {...rest}>
        {children}
      </a>
    );
  },
);

const UiContext = React.createContext<UiContextValue>({
  Link: defaultLink,
  messages: esMessages,
});

export function UiProvider({
  children,
  Link = defaultLink,
  messages,
}: UiProviderProps) {
  const value = React.useMemo(
    () => ({
      Link,
      messages: mergeMessages(esMessages, messages),
    }),
    [Link, messages],
  );
  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi(): UiContextValue {
  return React.useContext(UiContext);
}

/** Resolved UI chrome messages (defaults `es` unless overridden via UiProvider). */
export function useUiMessages(): UiMessages {
  return React.useContext(UiContext).messages;
}
