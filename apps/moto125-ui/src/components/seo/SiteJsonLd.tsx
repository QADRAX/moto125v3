import type { Config } from "@moto125/api-client";
import { SOCIAL_LINKS } from "@/constants";
import { mediaUrl } from "@/utils/utils";
import JsonLd from "./JsonLd";

/** Who publishes the site and what it is called, for search engines. */
export default function SiteJsonLd({ config }: { config: Config | null }) {
  const base = (
    config?.canonicalUrl ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.moto125.cc"
  ).replace(/\/$/, "");
  const name = config?.siteName ?? "Moto125.cc";
  const logo = mediaUrl(config?.logo?.url) || undefined;
  const sameAs = Object.values(SOCIAL_LINKS).filter(Boolean);

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": `${base}/#organization`,
            name,
            url: `${base}/`,
            logo,
            sameAs: sameAs.length ? sameAs : undefined,
          },
          {
            "@type": "WebSite",
            "@id": `${base}/#website`,
            name,
            url: `${base}/`,
            inLanguage: "es-ES",
            publisher: { "@id": `${base}/#organization` },
          },
        ],
      }}
    />
  );
}
