"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  SiteLayout,
  type NavMenuItem,
  type SiteLayoutProps,
} from "@moto125/ui";
import { searchArticles } from "@/utils/searchArticles";
import ResetConsentButton from "@/components/googleAnalytics/ResetConsentButton";

export type SiteShellProps = {
  children: React.ReactNode;
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  navItems: NavMenuItem[];
  siteDescription?: string | null;
  footerNavLinks: NonNullable<SiteLayoutProps["footerNavLinks"]>;
  socialLinks: NonNullable<SiteLayoutProps["socialLinks"]>;
  footerBottom?: SiteLayoutProps["footerBottom"];
};

/** Client shell: SiteLayout + search navigation + consent reset slot. */
export default function SiteShell({
  children,
  siteName,
  logoUrl,
  logoAlt,
  navItems,
  siteDescription,
  footerNavLinks,
  socialLinks,
  footerBottom,
}: SiteShellProps) {
  const router = useRouter();

  const onSearch = React.useCallback(
    (query: string) => {
      const q = query.trim();
      if (!q) return;
      router.push(`/buscar?q=${encodeURIComponent(q)}`);
    },
    [router],
  );

  return (
    <SiteLayout
      siteName={siteName}
      logoUrl={logoUrl}
      logoAlt={logoAlt}
      navItems={navItems}
      siteDescription={siteDescription}
      footerNavLinks={footerNavLinks}
      socialLinks={socialLinks}
      footerBottom={footerBottom}
      footerExtraNavSlot={<ResetConsentButton />}
      onSearch={onSearch}
      searchArticles={searchArticles}
      showSearch
      stickyHeader
    >
      {children}
    </SiteLayout>
  );
}
