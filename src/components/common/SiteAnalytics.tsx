import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";

/*
 * Vercel Web Analytics is always included; it is cookieless and only
 * records data once Web Analytics is enabled for the project in Vercel.
 *
 * Google Analytics 4 loads only when NEXT_PUBLIC_GA_MEASUREMENT_ID is set.
 */
const gaMeasurementId =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";

const isValidGaId = /^G-[A-Z0-9]+$/.test(gaMeasurementId);

export function SiteAnalytics() {
  return (
    <>
      <Analytics />

      {isValidGaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
            strategy="afterInteractive"
          />

          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${gaMeasurementId}');`}
          </Script>
        </>
      ) : null}
    </>
  );
}
