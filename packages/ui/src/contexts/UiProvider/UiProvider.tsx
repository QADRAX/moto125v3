"use client";

import * as React from "react";
import { MqMotionGate } from "../../components/shared/utils/MqMotionGate.js";
import { esMessages } from "../../messages/es.js";
import { mergeMessages } from "../../messages/merge.js";
import type { UiMessages } from "../../messages/types.js";
import {
  EMPTY_CATALOG_LINKS,
  type CatalogLinks,
} from "../../utils/catalog/catalogLinks.js";
import type {
  UiContextValue,
  UiLinkProps,
  UiNavigate,
  UiProviderProps,
} from "./UiProvider.type.js";

const defaultLink = React.forwardRef<HTMLAnchorElement, UiLinkProps>(
  function DefaultLink({ href, children, ...rest }, ref) {
    return (
      <a ref={ref} href={href} {...rest}>
        {children}
      </a>
    );
  },
);

const defaultNavigate: UiNavigate = (href) => {
  if (typeof window !== "undefined") {
    window.location.assign(href);
  }
};

const UiContext = React.createContext<UiContextValue>({
  Link: defaultLink,
  navigate: defaultNavigate,
  messages: esMessages,
  catalogLinks: EMPTY_CATALOG_LINKS,
});

export function UiProvider({
  children,
  Link = defaultLink,
  navigate = defaultNavigate,
  messages,
  catalogLinks = EMPTY_CATALOG_LINKS,
}: UiProviderProps) {
  const value = React.useMemo(
    () => ({
      Link,
      navigate,
      messages: mergeMessages(esMessages, messages),
      catalogLinks,
    }),
    [Link, navigate, messages, catalogLinks],
  );
  return (
    <UiContext.Provider value={value}>
      <MqMotionGate />
      {children}
    </UiContext.Provider>
  );
}

export function useUi(): UiContextValue {
  return React.useContext(UiContext);
}

/** Resolved UI chrome messages (defaults `es` unless overridden via UiProvider). */
export function useUiMessages(): UiMessages {
  return React.useContext(UiContext).messages;
}

/** The tests the catalog cards link to (none when not given). */
export function useCatalogLinks(): CatalogLinks {
  return React.useContext(UiContext).catalogLinks;
}
