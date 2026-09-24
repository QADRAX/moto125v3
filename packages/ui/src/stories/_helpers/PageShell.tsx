import type { ReactNode } from "react";
import { SiteLayout } from "../../components/moto125/organisms/chrome/SiteLayout/SiteLayout";
import { SITE } from "./site";

/** Storybook helper — all page stories should wrap content with this. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <SiteLayout
      siteName={SITE.name}
      logoUrl={SITE.logoUrl}
      logoAlt={SITE.name}
      navItems={[...SITE.navItems]}
      siteDescription={SITE.description}
      footerNavLinks={[...SITE.footerNav]}
      socialLinks={[...SITE.social]}
      footerBottom={{ version: "0.1.0" }}
      stickyHeader
    >
      {children}
    </SiteLayout>
  );
}
