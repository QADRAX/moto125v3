import type { ReactNode } from "react";
import { SiteHeader } from "../../components/generic/organisms/SiteHeader/SiteHeader";
import { SiteFooter } from "../../components/generic/organisms/SiteFooter/SiteFooter";
import { SITE } from "./site";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader
        siteName={SITE.name}
        logoUrl={SITE.logoUrl}
        logoAlt={SITE.name}
        navItems={[...SITE.navItems]}
      />
      <main>{children}</main>
      <SiteFooter
        siteName={SITE.name}
        siteDescription={SITE.description}
        logoUrl={SITE.logoUrl}
        logoAlt={SITE.name}
        navLinks={[...SITE.footerNav]}
        socialLinks={[...SITE.social]}
        bottom={{ version: "0.1.0" }}
      />
    </>
  );
}
