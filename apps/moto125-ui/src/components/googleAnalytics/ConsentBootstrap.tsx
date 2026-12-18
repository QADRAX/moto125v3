import "server-only";
import { cookies } from "next/headers";
import { serializeForScript } from "@/utils/serializeForScript";
import { InlineHeadScript } from "./InlineHeadScript";

const CONSENT_CHOICES: readonly string[] = ["all", "analytics", "deny"];

/**
 * Bootstrap Consent Mode v2:
 * - Default denied (GDPR-friendly).
 * - Apply saved choice from cookie BEFORE GA loads.
 */
export default async function ConsentBootstrap({
  cookieName = "m125-consent",
}: {
  cookieName?: string;
}) {
  const saved = (await cookies()).get(cookieName)?.value ?? "";
  // Cookies are attacker-influenced: only known choices reach the inline script.
  const choice = CONSENT_CHOICES.includes(saved) ? saved : "";
  const choiceJs = serializeForScript(choice);

  return (
    <InlineHeadScript
      id="consent-bootstrap"
      html={`
        window.dataLayer = window.dataLayer || [];
        function gtag(){ dataLayer.push(arguments); }
        window.gtag = window.gtag || gtag;

        gtag('consent', 'default', {
          ad_storage: 'denied',
          analytics_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          wait_for_update: 500
        });

        (function(){
          var choice = ${choiceJs};
          if (!choice) return;
          if (choice === 'all') {
            gtag('consent', 'update', {
              ad_storage: 'granted',
              analytics_storage: 'granted',
              ad_user_data: 'granted',
              ad_personalization: 'granted'
            });
          } else if (choice === 'analytics') {
            gtag('consent', 'update', { analytics_storage: 'granted' });
          } else if (choice === 'deny') {
            gtag('consent', 'update', {
              ad_storage: 'denied',
              analytics_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied'
            });
          }
        })();
      `}
    />
  );
}
