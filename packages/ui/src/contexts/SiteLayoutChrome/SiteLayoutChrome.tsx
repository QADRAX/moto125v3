"use client";

import * as React from "react";

export type SiteLayoutChromeContextValue = {
  /**
   * Embedded footer body (no top rule) for CatalogBrowseLayout to render
   * under the sticky dock — one continuous chrome with SiteFooter content.
   */
  footer: React.ReactNode;
  /** True while a CatalogBrowseLayout is hosting the footer. */
  footerClaimed: boolean;
  claimFooter: () => void;
  releaseFooter: () => void;
};

const SiteLayoutChromeContext =
  React.createContext<SiteLayoutChromeContextValue | null>(null);

export function SiteLayoutChromeProvider({
  footer,
  children,
}: {
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  const [footerClaimed, setFooterClaimed] = React.useState(false);
  const claimFooter = React.useCallback(() => setFooterClaimed(true), []);
  const releaseFooter = React.useCallback(() => setFooterClaimed(false), []);
  const value = React.useMemo(
    () => ({ footer, footerClaimed, claimFooter, releaseFooter }),
    [footer, footerClaimed, claimFooter, releaseFooter],
  );

  return (
    <SiteLayoutChromeContext.Provider value={value}>
      {children}
    </SiteLayoutChromeContext.Provider>
  );
}

/** Site chrome bridge — null outside SiteLayout. */
export function useSiteLayoutChrome(): SiteLayoutChromeContextValue | null {
  return React.useContext(SiteLayoutChromeContext);
}
