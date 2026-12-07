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
    return () => {
      s.remove();
    };
  }, []);
  useEffect(() => {
    const host = window.location.hostname.toLowerCase();
    if (
      host === "127.0.0.1" ||
      host === "localhost" ||
      host === "0.0.0.0" ||
      host === "::1" ||
      host === "[::1]" ||
      host.endsWith(".local") ||
      host.endsWith(".localhost")
    ) {
      return;
    }
    const inferSource = (refHost: string) => {
      if (!refHost) return "";
      const h = refHost.toLowerCase();
      if (h === "dev.to" || h.endsWith(".dev.to")) return "devto";
      if (h === "github.com" || h.endsWith(".github.com")) return "github";
      if (h === "reddit.com" || h.endsWith(".reddit.com")) return "reddit";
      if (h.includes("google.")) return "google_organic";
      if (h === "bing.com" || h.endsWith(".bing.com")) return "bing_organic";
      if (h === "youtube.com" || h.endsWith(".youtube.com") || h === "youtu.be") return "youtube";
      if (h === "x.com" || h === "twitter.com" || h === "t.co") return "x";
      if (h === "linkedin.com" || h.endsWith(".linkedin.com") || h === "lnkd.in") return "linkedin";
      if (h === "www.corenovacloud.com") return "www";
      if (h === "docs.corenovacloud.com") return "docs";
      if (h === "launch.corenovacloud.com") return "";
      return h;
    };
    const getUtm = (refHost: string) => {
      const params = new URLSearchParams(window.location.search);
      const src = params.get("utm_source") || "";
      const med = params.get("utm_medium") || "";
      const cam = params.get("utm_campaign") || "";
      if (src) {
        const val = { utm_source: src, utm_medium: med, utm_campaign: cam };
        try {
          window.sessionStorage.setItem("corenova_utm", JSON.stringify(val));
        } catch {
          // ignore storage errors
        }
        return val;
      }
      try {
        const saved = JSON.parse(window.sessionStorage.getItem("corenova_utm") || "null");
        if (saved && saved.utm_source) return saved as { utm_source: string; utm_medium: string; utm_campaign: string };
      } catch {
        // ignore storage errors
      }
      const inferred = inferSource(refHost) || "launch_direct";
      const out = { utm_source: inferred, utm_medium: inferred === "launch_direct" ? "direct" : "referral", utm_campaign: "" };
      try {
        window.sessionStorage.setItem("corenova_utm", JSON.stringify(out));
      } catch {
        // ignore storage errors
      }
      return out;
    };
    let initRef = "";
    try {
      initRef = document.referrer ? new URL(document.referrer).hostname : "";
    } catch {
      initRef = "";
    }
    const cachedUtm = getUtm(initRef);
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href*="aws.amazon.com/marketplace"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      let refHost = initRef;
      try {
        if (document.referrer) refHost = new URL(document.referrer).hostname;
      } catch {
        refHost = initRef;
      }
      const appMatch = window.location.pathname.match(/\/apps\/([^/]+)/);
      const href = anchor.getAttribute("href") || "";
      const pvMatch = href.match(/prodview-[a-z0-9]+/i);
      const sku =
        anchor.getAttribute("data-marketplace-sku") ||
        (appMatch ? `launch:${appMatch[1]}` : pvMatch ? pvMatch[0].toLowerCase() : "seller-profile");
      const utm = getUtm(refHost);
      const payload = JSON.stringify({
        event_type: "marketplace_click",
        site: "launch",
        sku,
        page_path: window.location.pathname,
        utm_source: utm.utm_source || cachedUtm.utm_source,
        utm_medium: utm.utm_medium || cachedUtm.utm_medium,
        utm_campaign: utm.utm_campaign || cachedUtm.utm_campaign,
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
