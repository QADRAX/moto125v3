import type { ReactNode } from "react";
import "./globals.css";
import { Roboto_Condensed, Lato } from "next/font/google";
import type { Metadata } from "next";
import { buildPrimaryNav, mediaUrl } from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import { buildSiteMetadataFromConfig } from "@/server/seo";
import { getCatalogLinks } from "@/server/catalogLinks";
import { UiAppProvider } from "@/components/providers/UiAppProvider";
import SiteShell from "@/components/site/SiteShell";
import GATag from "@/components/googleAnalytics/GATag";
import GAListener from "@/components/googleAnalytics/GAListener";
import ConsentDialog from "@/components/googleAnalytics/ConsentDialog";
import ConsentBootstrap from "@/components/googleAnalytics/ConsentBootstrap";
import {
  COOKIES_CONSENT_DENY_TTL_HOURS,
  COOKIES_CONSENT_GRANT_TTL_DAYS,
  GITHUB_REPO_URL,
  NAV_LINKS,
  SOCIAL_LINKS,
} from "@/constants";
import packageJson from "../../package.json";

const heading = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const body = Lato({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-body",
  display: "swap",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const state = await getMirrorState();
  const cfg = state?.data?.config ?? null;
  return buildSiteMetadataFromConfig(cfg);
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const state = await getMirrorState();
  const cfg = state?.data?.config ?? null;
  const gaId = cfg?.googleAnalyticsId;
  const logoSrc = mediaUrl(cfg?.logo?.url);

  const siteName = cfg?.siteName ?? "moto125-ui";
  const siteDescription =
    cfg?.openGraphDescription ??
    cfg?.metaDescriptionDefault ??
    "Comparativas, pruebas y datos de motos 125.";

  const navItems = buildPrimaryNav();

  const socialLinks = (
    [
      SOCIAL_LINKS.youtube
        ? {
            href: SOCIAL_LINKS.youtube,
            label: "YouTube",
            icon: "youtube" as const,
          }
        : null,
      SOCIAL_LINKS.github
        ? {
            href: SOCIAL_LINKS.github,
            label: "GitHub",
            icon: "github" as const,
          }
        : null,
      SOCIAL_LINKS.facebook
        ? {
            href: SOCIAL_LINKS.facebook,
            label: "Facebook",
            icon: "facebook" as const,
          }
        : null,
    ] as const
  ).filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <html lang="es" className={`${heading.variable} ${body.variable}`}>
      <body className="bg-[var(--color-bg)] text-[var(--color-text)] font-body antialiased">
        {/* Injected via useServerInsertedHTML (avoids React 19 script-in-tree warning). */}
        <ConsentBootstrap />
        {gaId ? <GATag gaId={gaId} /> : null}

        <UiAppProvider catalogLinks={getCatalogLinks(state)}>
          <SiteShell
            siteName={siteName}
            logoUrl={logoSrc}
            logoAlt={cfg?.logo?.alternativeText ?? siteName}
            navItems={navItems}
            siteDescription={siteDescription}
            footerNavLinks={[...NAV_LINKS]}
            socialLinks={[...socialLinks]}
            footerBottom={{
              year: new Date().getFullYear(),
              version: packageJson.version,
              repoUrl: GITHUB_REPO_URL,
            }}
          >
            {children}
          </SiteShell>
        </UiAppProvider>

        {gaId ? (
          <>
            <GAListener gaId={gaId} />
            <ConsentDialog
              gaId={gaId}
              logoSrc={logoSrc}
              denyTtlHours={COOKIES_CONSENT_DENY_TTL_HOURS}
              grantTtlDays={COOKIES_CONSENT_GRANT_TTL_DAYS}
              privacyHref="/politica-de-privacidad"
            />
          </>
        ) : null}
      </body>
    </html>
  );
}
