export interface CrossSellItem {
  badge: { en: string; zh: string };
  title: { en: string; zh: string };
  body: { en: string; zh: string };
  primaryCta: { en: string; zh: string };
  primaryUrl: string;
  secondaryCta: { en: string; zh: string };
  secondaryUrl: string;
}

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
  primaryCta: { en: "View Private AI Sandbox on AWS Marketplace", zh: "前往 AWS Marketplace 订阅私有 AI 镜像" },
  primaryUrl: "https://aws.amazon.com/marketplace/pp/prodview-os7kg3e24oqpw",
  secondaryCta: { en: "Read Hardened AMI Docs", zh: "查看生产镜像文档" },
  secondaryUrl: "https://docs.corenovacloud.com/hardened-amis/",
};

const MCP_SECURITY_CARD: CrossSellItem = {
  badge: { en: "In-VPC Zero-Egress & Remote MCP", zh: "企业级 In-VPC 零出网 & Remote MCP" },
  title: {
    en: "Scrub RAG docs In-VPC & guard AI prompts in <15ms",
    zh: "In-VPC 脱敏 RAG 文档 & 15ms 守护 AI 提示词与云安全",
  },
  body: {
    en: "Deploy Doc & PII Redaction MCP v1.1.0 ($79/mo In-VPC for PDF/DOCX/XLSX hidden sheets) or AI Guard ($99/mo In-VPC / $29 SaaS) + Cloud Audit v1.4.0 (Bedrock cost bounds + SARIF 2.1.0), billed via AWS Marketplace.",
    zh: "在您自己的 VPC 部署 Doc & PII 脱敏 MCP v1.1.0（$79/月，含 Excel 隐藏表/元数据）或 AI Guard MCP（$99/月 In-VPC / $29 SaaS）与 Cloud Audit v1.4.0（Bedrock 成本防线 + SARIF 2.1.0），AWS Marketplace 统一结算。",
  },
  primaryCta: { en: "Explore In-VPC MCP Docs", zh: "查看 In-VPC MCP 文档" },
  primaryUrl: "https://docs.corenovacloud.com/doc-pii-mcp/",
  secondaryCta: { en: "Subscribe Doc & PII MCP ($79/mo)", zh: "订阅 Doc & PII MCP ($79/月)" },
  secondaryUrl: "https://aws.amazon.com/marketplace/pp/prodview-ri7sjmiuiafbq",
};

const DEVOPS_AUDIT_CARD: CrossSellItem = {
  badge: { en: "CoreNova Cloud Audit MCP v1.4.0", zh: "CoreNova 云安全审计 MCP v1.4.0" },
  title: {
    en: "Audit AWS IAM, Bedrock costs, S3+KMS & EKS in <15ms",
    zh: "15ms 审计 AWS IAM、Bedrock 成本边界、S3+KMS 与 EKS",
  },
  body: {
    en: "Catch Bedrock cost bombs, cross-account S3+KMS+AssumeRole leaks, IAM PassRole escalation, and EKS hostPath risks via 3s online sandbox, MCP, or GitHub SARIF 2.1.0 PR gates—zero data retention.",
    zh: "通过 3 秒在线沙箱、本地 MCP 与 GitHub SARIF 2.1.0 PR 门禁，拦截 Bedrock 天价调用风险、跨账号 S3+KMS 越权与 IAM/EKS 漏洞，零数据留存。",
  },
  primaryCta: { en: "Read Cloud Audit v1.4.0 Docs", zh: "查看 Cloud Audit v1.4.0 文档" },
  primaryUrl: "https://docs.corenovacloud.com/cloud-audit-mcp/",
  secondaryCta: { en: "Subscribe Cloud Audit SaaS ($29/mo)", zh: "订阅 Cloud Audit SaaS ($29/月)" },
  secondaryUrl: "https://aws.amazon.com/marketplace/pp/prodview-sznn657iabktu",
};

export function crossSellForApp(slug: string): CrossSellItem | null {
  if (slug === "open-webui" || slug === "ollama") return AI_SANDBOX_CARD;
  if (["n8n", "nocodb", "metabase"].includes(slug)) return MCP_SECURITY_CARD;
  if (["grafana", "gitea", "portainer", "code-server"].includes(slug)) return DEVOPS_AUDIT_CARD;
  return null;
}
