import { useEffect } from "react";
import { Navigate, Outlet, useParams } from "react-router-dom";
import { useI18n } from "../i18n";
import { DATA_BACKEND } from "../data/generated";
import { CF_WEB_ANALYTICS_TOKEN } from "../lib/analytics";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

function Shell() {
  const { t, locale } = useI18n();
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  // Cloudflare Web Analytics beacon — injected on hydration only when the token
  // is configured (see lib/analytics.ts). No token → no third-party script.
  useEffect(() => {
    if (!CF_WEB_ANALYTICS_TOKEN) return;
    const s = document.createElement("script");
    s.defer = true;
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.dataset.cfBeacon = JSON.stringify({ token: CF_WEB_ANALYTICS_TOKEN });
    document.head.appendChild(s);
    useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href*="aws.amazon.com/marketplace"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const params = new URLSearchParams(window.location.search);
      let refHost = "";
      try {
        refHost = document.referrer ? new URL(document.referrer).hostname : "";
      } catch {
        refHost = "";
      }
      const appMatch = window.location.pathname.match(/\/apps\/([^/]+)/);
      const sku =
        anchor.getAttribute("data-marketplace-sku") ||
        (appMatch ? `launch:${appMatch[1]}` : window.location.pathname.replace(/^\/|\/$/g, "") || "seller-profile");
      const payload = JSON.stringify({
        event_type: "marketplace_click",
        site: "launch",
        sku,
        page_path: window.location.pathname,
        utm_source: params.get("utm_source") || "",
        utm_medium: params.get("utm_medium") || "",
        utm_campaign: params.get("utm_campaign") || "",
        referrer_host: refHost,
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon("https://guard.corenovacloud.com/v1/track", payload);
      } else if (window.fetch) {
        window.fetch("https://guard.corenovacloud.com/v1/track", {
          method: "POST",
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return () => {
      s.remove();
    };
  }, []);
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href*="aws.amazon.com/marketplace"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const params = new URLSearchParams(window.location.search);
      let refHost = "";
      try {
        refHost = document.referrer ? new URL(document.referrer).hostname : "";
      } catch {
        refHost = "";
      }
      const appMatch = window.location.pathname.match(/\/apps\/([^/]+)/);
      const sku =
        anchor.getAttribute("data-marketplace-sku") ||
        (appMatch ? `launch:${appMatch[1]}` : window.location.pathname.replace(/^\/|\/$/g, "") || "seller-profile");
      const payload = JSON.stringify({
        event_type: "marketplace_click",
        site: "launch",
        sku,
        page_path: window.location.pathname,
        utm_source: params.get("utm_source") || "",
        utm_medium: params.get("utm_medium") || "",
        utm_campaign: params.get("utm_campaign") || "",
        referrer_host: refHost,
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon("https://guard.corenovacloud.com/v1/track", payload);
      } else if (window.fetch) {
        window.fetch("https://guard.corenovacloud.com/v1/track", {
          method: "POST",
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return (
    <>
      {/* Bootstrap-stage notice: only while the build reads Repo C's local fixtures.
          It disappears by itself once VERIFIED_BACKEND=r2. */}
      {DATA_BACKEND === "dir" && <div className="mock-banner">{t("bootstrap_notice")}</div>}
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

// I18nProvider lives in App so the catch-all NotFound route (outside this
// layout) has a provider too.
export function Layout() {
  const { lang } = useParams();
  if (lang !== "en" && lang !== "zh") {
    return <Navigate to="/en" replace />;
  }
  return <Shell />;
}
