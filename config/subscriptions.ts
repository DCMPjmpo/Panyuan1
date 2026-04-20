import { ProductTier } from "@/types/subscriptions";

export const SUBSCRIPTION_TIERS: ProductTier[] = [
  {
    name: "社群版",
    id: "tier-community",
    amountFen: 129900,       // ¥1299/年
    priceDisplay: "¥1299",
    description: "自带技术感能自主探索工具的独立律师",
    durationDays: 365,
    featured: false,
    features: [
      "青狮龙虾 1 只",
      "1 年期使用权",
      "线上公开课",
      "社群答疑",
    ],
  },
  {
    name: "线上课程版",
    id: "tier-online",
    amountFen: 199900,       // ¥1999/年
    priceDisplay: "¥1999",
    description: "想系统掌握龙虾跟着镐赞学满一年",
    durationDays: 365,
    featured: false,
    features: [
      "青狮龙虾 1 只",
      "1 年期使用权",
      "线上进阶课程",
      "社群答疑",
      "> 12 次/年会议答疑",
      "远程服务",
    ],
  },
  {
    name: "线下课程版",
    id: "tier-offline",
    amountFen: 299900,       // ¥2999/年
    priceDisplay: "¥2999",
    description: "想快速上手面对面解决所有疑问",
    durationDays: 365,
    featured: true,
    features: [
      "青狮龙虾 1 只",
      "1 年期使用权",
      "线上进阶课程",
      "社群答疑",
      "> 12 次/年会议答疑",
      "远程服务",
      "线下交付",
    ],
  },
  {
    name: "团队线下内训",
    id: "tier-team",
    amountFen: 199900,       // ¥1999/人/年
    priceDisplay: "¥1999",
    description: "整个团队一起提效适合律所或区域律师群体",
    durationDays: 365,
    featured: false,
    features: [
      "青狮龙虾 15 只",
      "1 年期使用权",
      "线上进阶课程",
      "社群答疑",
      "> 12 次/年会议答疑",
      "远程服务",
      "线下交付",
      "最低 15 人起",
    ],
  },
];

export const CREDITS_TIERS: ProductTier[] = [];


