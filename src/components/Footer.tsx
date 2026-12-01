import { useI18n } from "../i18n";
import { AppLink } from "./ui";
import { RocketIcon } from "./Icons";
import { REQUEST_APP_URL } from "../lib/links";

export function Footer() {
  const { locale, t } = useI18n();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="footer__logo-mark">
              <RocketIcon size={13} />
            </span>
            CoreNova Launch
          </div>
          <p className="footer__tagline">{t("footer_tagline")}</p>
        </div>
        <div className="footer__col">
          <div className="footer__col-title">{t("footer_products")}</div>
          <AppLink to="/apps">{t("browse")}</AppLink>
          <AppLink to="/updates">{t("updates")}</AppLink>
          <AppLink to="/solutions">{t("solutions")}</AppLink>
          <a href="https://www.corenovacloud.com/" target="_blank" rel="noreferrer">
            CoreNova Cloud ↗
          </a>
        </div>
        <div className="footer__col">
          <div className="footer__col-title">{t("footer_resources")}</div>
          <AppLink to="/docs">{t("footer_docs")}</AppLink>
          <a href="https://docs.corenovacloud.com/" target="_blank" rel="noreferrer">
            {locale === "zh" ? "CoreNova 产品文档 ↗" : "CoreNova Product Docs ↗"}
          </a>
          <a
            href="https://aws.amazon.com/marketplace/seller-profile?id=seller-kbf3ztbtbdc5o"
            target="_blank"
            rel="noreferrer"
          >
            AWS Marketplace ↗
          </a>
          <a
            href="https://github.com/CoreNovaLabs/CoreNovaLaunch"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a href={REQUEST_APP_URL} target="_blank" rel="noreferrer">
            {t("request_app")}
          </a>
        </div>
        <div className="footer__col">
          <div className="footer__col-title">{t("footer_regions")}</div>
          <div className="footer__region">
            <span className="footer__region-dot" />
            {locale === "zh" ? "17 个全球 AWS 区域（北美 · 欧洲 · 亚太）" : "17 Global AWS Regions (US · EU · APAC)"}
          </div>
          <p className="footer__region-note">
            {locale === "zh"
              ? "默认搭载 CoreNova Ubuntu 22.04 商业加固 AMI（AWS Marketplace）或社区公共镜像。"
              : "Powered by CoreNova Ubuntu 22.04 Hardened AMI (AWS Marketplace) or public community AMIs."}
          </p>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="footer__bottom-inner">
          <span>{t("copyright")}</span>
        </div>
      </div>
    </footer>
  );
}
