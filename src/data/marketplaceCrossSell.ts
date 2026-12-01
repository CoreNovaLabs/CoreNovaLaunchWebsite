export interface CrossSellItem {
  badge: { en: string; zh: string };
  title: { en: string; zh: string };
  body: { en: string; zh: string };
  primaryCta: { en: string; zh: string };
  primaryUrl: string;
  secondaryCta: { en: string; zh: string };
  secondaryUrl: string;
}

const SELLER_URL = "https://aws.amazon.com/marketplace/seller-profile?id=seller-kbf3ztbtbdc5o";

const AI_SANDBOX_CARD: CrossSellItem = {
  badge: { en: "Turnkey Production AI AMI", zh: "开箱即用生产级私有 AI 镜像" },
  title: {
    en: "Need GPU acceleration + vLLM with zero data egress?",
    zh: "需要 GPU 推理加速 + vLLM 且零数据出网？",
  },
  body: {
    en: "Deploy CoreNova Private AI Sandbox (Open WebUI + Ollama + vLLM) or Ubuntu 22.04 Hardened GPU CUDA AMI directly from AWS Marketplace—with zero-SSH SSM access and consolidated AWS billing.",
    zh: "直接通过 AWS Marketplace 启动 CoreNova Private AI Sandbox（Open WebUI + Ollama + vLLM）或 GPU CUDA 加固镜像，免 SSH（纯 SSM）接入，AWS 账单合并结算。",
  },
  primaryCta: { en: "View AI & GPU AMIs on AWS Marketplace", zh: "前往 AWS Marketplace 订阅 AI/GPU 镜像" },
  primaryUrl: SELLER_URL,
  secondaryCta: { en: "Read Hardened AMI Docs", zh: "查看生产镜像文档" },
  secondaryUrl: "https://docs.corenovacloud.com/hardened-amis/",
};

const MCP_SECURITY_CARD: CrossSellItem = {
  badge: { en: "CoreNova Enterprise MCP", zh: "CoreNova 企业级安全 MCP" },
  title: {
    en: "Protect your AI workflows & AWS IAM in <15ms",
    zh: "15ms 内守护你的 AI 工作流与 AWS 云安全",
  },
  body: {
    en: "Pair this deployment with CoreNova AI Guard (PII & prompt-injection firewall) and Cloud Audit MCP v1.2.0 (SARIF 2.1.0 GitHub PR gate). Zero data retention, consolidated AWS Marketplace billing.",
    zh: "搭配 CoreNova AI Guard（PII 与提示注入防火墙）和 Cloud Audit MCP v1.2.0（SARIF 2.1.0 GitHub PR 门禁），零数据留存，全部通过 AWS Marketplace 统一结算。",
  },
  primaryCta: { en: "Explore AI Guard & Cloud Audit Docs", zh: "查看 AI Guard 与云审计文档" },
  primaryUrl: "https://docs.corenovacloud.com/",
  secondaryCta: { en: "AWS Marketplace Portfolio", zh: "浏览 AWS Marketplace 店铺" },
  secondaryUrl: SELLER_URL,
};

const DEVOPS_AUDIT_CARD: CrossSellItem = {
  badge: { en: "CoreNova Cloud Audit MCP v1.2.0", zh: "CoreNova 云安全审计 MCP v1.2.0" },
  title: {
    en: "Audit AWS IAM, Terraform & EKS manifests in <15ms",
    zh: "15ms 内静态审计 AWS IAM、Terraform 与 EKS 配置",
  },
  body: {
    en: "Catch wildcard IAM PassRole privilege escalation, public SSH/DB security groups, and EKS hostPath/CAP_SYS_ADMIN risks via MCP or GitHub Code Scanning SARIF 2.1.0 PR gates—zero data retention.",
    zh: "通过本地 MCP 与 GitHub Code Scanning SARIF 2.1.0 PR 门禁，实时拦截 IAM 间接提权、公网 SSH/DB 端口与 EKS Pod 越权风险，零数据留存。",
  },
  primaryCta: { en: "Read Cloud Audit v1.2.0 Docs", zh: "查看 Cloud Audit v1.2.0 文档" },
  primaryUrl: "https://docs.corenovacloud.com/cloud-audit-mcp/",
  secondaryCta: { en: "AWS Marketplace Portfolio", zh: "浏览 AWS Marketplace 店铺" },
  secondaryUrl: SELLER_URL,
};

export function crossSellForApp(slug: string): CrossSellItem | null {
  if (slug === "open-webui" || slug === "ollama") return AI_SANDBOX_CARD;
  if (["n8n", "nocodb", "metabase"].includes(slug)) return MCP_SECURITY_CARD;
  if (["grafana", "gitea", "portainer", "code-server"].includes(slug)) return DEVOPS_AUDIT_CARD;
  return null;
}
