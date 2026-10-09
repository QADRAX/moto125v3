import "server-only";
import { InlineHeadScript } from "./InlineHeadScript";

/**
 * Injects Consent Mode v2 defaults (deny until user acts).
 * Prefer {@link ConsentBootstrap} when a saved cookie must be applied.
 */
export default function ConsentDefaults() {
  return (
    <InlineHeadScript
      id="consent-default"
      html={`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('consent', 'default', {
          'ad_storage': 'denied',
          'analytics_storage': 'denied',
          'ad_user_data': 'denied',
          'ad_personalization': 'denied',
          'wait_for_update': 500
        });
      `}
    />
  );
}
