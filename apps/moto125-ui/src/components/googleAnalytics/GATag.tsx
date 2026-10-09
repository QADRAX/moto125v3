import "server-only";
import { ExternalHeadScript, InlineHeadScript } from "./InlineHeadScript";

type Props = { gaId: string };

/**
 * Loads gtag.js and initializes GA4 (after ConsentBootstrap in the layout).
 */
export default function GATag({ gaId }: Props) {
  return (
    <>
      <ExternalHeadScript
        id="gtag-js"
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
      />
      <InlineHeadScript
        id="gtag-init"
        html={`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', ${JSON.stringify(gaId)}, {
            send_page_view: false,
            transport_type: 'beacon',
            ads_data_redaction: true
          });
        `}
      />
    </>
  );
}
