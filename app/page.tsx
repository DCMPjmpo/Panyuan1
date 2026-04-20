"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, TrendingUp, Users, CheckCircle2, Download, Play } from "lucide-react";
import { PricingSection } from "@/components/pricing-section";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-background -z-10" />
        
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
                律师龙虾，就用青狮龙虾
              </h1>
              <p className="text-xl text-muted-foreground max-w-[600px] mx-auto">
                拥有 7x24 律师专属 AI 助理
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 w-full justify-center"
            >
              <Link href="/sign-up">
                <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-lg gap-2">
                  申请试用 <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8 text-lg gap-2">
                查看安装视频 <Play className="w-4 h-4" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="w-full max-w-2xl"
            >
              <div className="bg-background border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4">Windows / 电脑</h3>
                <p className="text-muted-foreground mb-4">视网络情况，3 ~ 5 分钟安装完毕</p>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">1</div>
                    <span>第一步：下载安装器（.exe）</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">2</div>
                    <span>第二步：运行安装脚本</span>
                  </div>
                  <Button variant="secondary" className="mt-4 gap-2">
                    <Download className="w-4 h-4" />
                    下载安装器
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-muted/50">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">3 点选择青狮龙虾的理由</h2>
            <p className="text-muted-foreground text-lg">专为律师而生，不是通用 AI 套壳</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-background p-8 rounded-xl border hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 border-y">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">跟着镐赞养龙虾</h2>
            <p className="text-muted-foreground text-lg">不用担心学不会——提供远程服务 & 会议答疑，让你真正养好龙虾</p>
          </div>

          <PricingSection/>

          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground">支持发票 · 支持公户付款</p>
          </div>
        </div>
      </section>

    </div>
  );
}

const features = [
  {
    title: "节省90%的时间",
    description: "省下一个助理的成本。处理卷宗、起草文书、整理庭审记录——过去需要一个助理干的活，龙虾全包。资深律师用龙虾，节省 90% 时间，省下一个助理的成本。",
    icon: <Clock className="w-6 h-6" />,
  },
  {
    title: "跑赢80%的同行",
    description: "拉平顶尖律师的专业差距。用你自己的 API Key，直连全球顶尖 AI 模型，让刚入行的律师也能用上行业大佬同等级的\"法律脑\"。跑赢 80% 的同行。",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    title: "提升3×运营能力",
    description: "拥有一个运营团队。公众号、小红书、视频脚本、文章、出书……龙虾帮你一个人撑起律师品牌的全部内容运营，提升 3 倍运营能力，相当于拥有一支 3 人运营团队。",
    icon: <Users className="w-6 h-6" />,
  },
];

