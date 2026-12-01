import rawMap from "./regionAmiMap.json" with { type: "json" };

export type AmiTier = "marketplace" | "community";

export interface RegionInfo {
  code: string;
  group: "americas" | "europe" | "apac";
  label: { en: string; zh: string };
}

export const REGION_CATALOG: RegionInfo[] = [
  { code: "us-east-1", group: "americas", label: { en: "US East (N. Virginia)", zh: "美国东部（弗吉尼亚北部）" } },
  { code: "us-east-2", group: "americas", label: { en: "US East (Ohio)", zh: "美国东部（俄亥俄）" } },
  { code: "us-west-1", group: "americas", label: { en: "US West (N. California)", zh: "美国西部（加利福尼亚北部）" } },
  { code: "us-west-2", group: "americas", label: { en: "US West (Oregon)", zh: "美国西部（俄勒冈）" } },
  { code: "ca-central-1", group: "americas", label: { en: "Canada (Central)", zh: "加拿大（中部）" } },
  { code: "sa-east-1", group: "americas", label: { en: "South America (São Paulo)", zh: "南美洲（圣保罗）" } },
  { code: "eu-west-1", group: "europe", label: { en: "Europe (Ireland)", zh: "欧洲（爱尔兰）" } },
  { code: "eu-west-2", group: "europe", label: { en: "Europe (London)", zh: "欧洲（伦敦）" } },
  { code: "eu-west-3", group: "europe", label: { en: "Europe (Paris)", zh: "欧洲（巴黎）" } },
  { code: "eu-central-1", group: "europe", label: { en: "Europe (Frankfurt)", zh: "欧洲（法兰克福）" } },
  { code: "eu-north-1", group: "europe", label: { en: "Europe (Stockholm)", zh: "欧洲（斯德哥尔摩）" } },
  { code: "ap-southeast-1", group: "apac", label: { en: "Asia Pacific (Singapore)", zh: "亚太地区（新加坡）" } },
  { code: "ap-northeast-1", group: "apac", label: { en: "Asia Pacific (Tokyo)", zh: "亚太地区（东京）" } },
  { code: "ap-northeast-2", group: "apac", label: { en: "Asia Pacific (Seoul)", zh: "亚太地区（首尔）" } },
  { code: "ap-northeast-3", group: "apac", label: { en: "Asia Pacific (Osaka)", zh: "亚太地区（大阪）" } },
  { code: "ap-southeast-2", group: "apac", label: { en: "Asia Pacific (Sydney)", zh: "亚太地区（悉尼）" } },
  { code: "ap-south-1", group: "apac", label: { en: "Asia Pacific (Mumbai)", zh: "亚太地区（孟买）" } },
];

export interface RegionAmiMapData {
  updated_at: string;
  marketplace_base: {
    entity_id: string;
    product_code: string;
    name: string;
    arch: string;
    subscribe_url: string;
    regions: Record<string, string>;
  };
  community_base: {
    name: string;
    arch: string;
    regions: Record<string, string>;
  };
}

export const REGION_AMI_MAP = rawMap as RegionAmiMapData;
