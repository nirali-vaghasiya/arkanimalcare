"use client";
// Replaces the WP "Site Kit" output on the Next.js site, same behaviour as WP:
//  - Google Consent Mode: everything "denied" by default
//  - GA4 (gtag.js) + Google Tag Manager always load (cookieless until consent)
//  - when the visitor accepts cookies AND leaves "Google tracking" on in the cookie banner,
//    consent is updated to "granted" (analytics_storage)
import { useEffect } from "react";
import Script from "next/script";
import { isServiceAllowed } from "@/lib/consent";

type Props = { gaId?: string; gtmId?: string };

function pushGtag(...args: unknown[]) {
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  // gtag.js expects the real `arguments` object, not an array
  (function (..._a: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  })(...args);
}

export default function GoogleAnalytics({ gaId, gtmId }: Props) {
  useEffect(() => {
    const sync = () => {
      const granted = isServiceAllowed("tracking");
      pushGtag("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
    };
    sync();
    window.addEventListener("ark-consent-changed", sync);
    return () => window.removeEventListener("ark-consent-changed", sync);
  }, []);

  if (!gaId && !gtmId) return null;

  const init = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_personalization:'denied',ad_storage:'denied',ad_user_data:'denied',analytics_storage:'denied',functionality_storage:'denied',security_storage:'denied',personalization_storage:'denied',wait_for_update:500});
${gaId ? `gtag('js',new Date());gtag('config','${gaId}');` : ""}`;

  return (
    <>
      <Script id="google-consent-init" strategy="afterInteractive">
        {init}
      </Script>
      {gaId && <Script id="ga4-src" src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />}
      {gtmId && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      )}
      {gtmId && (
        <noscript>
          <iframe src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
        </noscript>
      )}
    </>
  );
}
