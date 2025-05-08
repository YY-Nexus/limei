"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Crown, HelpCircle } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface MembershipPlan {
  id: string
  name: string
  price: number
  billingPeriod: "monthly" | "yearly"
  description: string
  features: string[]
  isPopular: boolean
  savingPercent?: number
}

export function MembershipPlans() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly")
  const [showFeatureDetails, setShowFeatureDetails] = useState(false)

  const plans: MembershipPlan[] = [
    {
      id: "basic",
      name: "文化爱好者",
      price: billingPeriod === "monthly" ? 19.9 : 199,
      billingPeriod,
      description: "适合初步了解河洛文化的爱好者",
      features: [
        "文化百科全部内容访问权限",
        "每月1次线上文化活动参与资格",
        "社区讨论区完整访问权限",
        "创作分享基础功能",
        "会员专属头像框",
      ],
      isPopular: false,
      savingPercent: billingPeriod === "yearly" ? 17 : undefined,
    },
    {
      id: "premium",
      name: "文化传承者",
      price: billingPeriod === "monthly" ? 49.9 : 499,
      billingPeriod,
      description: "适合深度研究与传播河洛文化的用户",
      features: [
        "包含文化爱好者的所有特权",
        "高清文化资源下载权限",
        "每月3次线上文化活动参与资格",
        "1次/月专家一对一文化咨询",
        "会员专属定制内容推送",
        "文创产品9折优惠",
      ],
      isPopular: true,
      savingPercent: billingPeriod === "yearly" ? 17 : undefined,
    },
    {
      id: "ultimate",
      name: "文化守护者",
      price: billingPeriod === "monthly" ? 99.9 : 999,
      billingPeriod,
      description: "适合深度参与河洛文化保护与传承的用户",
      features: [
        "包含文化传承者的所有特权",
        "无限制参与所有线上文化活动",
        "4次/月专家一对一文化咨询",
        "参与文化保护项目的机会",
        "会员专属线下活动优先参与权",
        "文创产品8折优惠",
        "定制文化内容服务",
      ],
      isPopular: false,
      savingPercent: billingPeriod === "yearly" ? 17 : undefined,
    },
  ]

  const featureDetails: Record<string, string> = {
    文化百科全部内容访问权限: "可以访问平台上所有的文化百科内容，包括高级和深度内容。",
    线上文化活动参与资格: "可以参与平台定期举办的线上讲座、工作坊、竞赛等文化活动。",
    社区讨论区完整访问权限: "可以在社区讨论区发布帖子、参与讨论、与其他文化爱好者交流。",
    创作分享基础功能: "可以在创作分享区上传自己的文化创作，如书法、绘画、诗词等。",
    会员专属头像框: "在平台上使用专属的会员头像框，彰显身份。",
    高清文化资源下载权限: "可以下载平台上的高清文化资源，如图片、视频、音频等。",
    专家一对一文化咨询: "可以预约平台专家进行一对一的文化咨询，解答疑问。",
    会员专属定制内容推送: "根据个人兴趣和需求，接收定制的文化内容推送。",
    文创产品折扣优惠: "购买平台文创产品时享受相应折扣。",
    参与文化保护项目的机会: "有机会参与平台发起的文化保护项目，为传统文化保护贡献力量。",
    会员专属线下活动优先参与权: "优先参与平台举办的线下文化活动，如展览、演出等。",
    定制文化内容服务: "可以请求平台为您定制特定主题的文化内容。",
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-center mb-8">
        <Tabs
          defaultValue="monthly"
          value={billingPeriod}
          onValueChange={(value) => setBillingPeriod(value as "monthly" | "yearly")}
          className="w-full max-w-xs"
        >
          <TabsList className="grid grid-cols-2 bg-slate-800/50 border border-pink-500/30 p-1">
            <TabsTrigger value="monthly" className="data-[state=active]:bg-pink-500">
              月付
            </TabsTrigger>
            <TabsTrigger value="yearly" className="data-[state=active]:bg-pink-500">
              年付
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card
              className={`bg-slate-800/50 border-pink-500/20 hover:border-pink-500/50 transition-colors overflow-hidden h-full ${
                plan.isPopular ? "border-pink-500 shadow-lg shadow-pink-500/20" : ""
              }`}
            >
              {plan.isPopular && (
                <div className="bg-pink-500 text-white text-center py-1 text-sm font-medium">最受欢迎</div>
              )}
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-xl text-white flex items-center gap-2">
                    <Crown className={`w-5 h-5 ${plan.isPopular ? "text-pink-400" : "text-gray-400"}`} />
                    {plan.name}
                  </CardTitle>
                  {plan.savingPercent && <Badge className="bg-green-500">省{plan.savingPercent}%</Badge>}
                </div>
                <p className="text-gray-300 text-sm">{plan.description}</p>
              </CardHeader>
              <CardContent className="pb-2">
                <div className="mb-4">
                  <span className="text-3xl font-bold text-white">¥{plan.price}</span>
                  <span className="text-gray-400 ml-1">/{plan.billingPeriod === "monthly" ? "月" : "年"}</span>
                </div>
                <ul className="space-y-2">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-4 h-4 p-0 ml-1"
                          onClick={() => setShowFeatureDetails(true)}
                        >
                          <HelpCircle className="w-3 h-3 text-gray-400" />
                        </Button>
                      </DialogTrigger>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-4">
                <Button
                  className={`w-full ${plan.isPopular ? "bg-pink-500 hover:bg-pink-600" : ""}`}
                  variant={plan.isPopular ? "default" : "outline"}
                >
                  {plan.isPopular ? "立即订阅" : "选择此方案"}
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* 特权详情弹窗 */}
      <Dialog open={showFeatureDetails} onOpenChange={setShowFeatureDetails}>
        <DialogContent className="bg-slate-800 border-pink-500/30 text-white">
          <DialogHeader>
            <DialogTitle>会员特权详情</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {Object.entries(featureDetails).map(([feature, description], index) => (
              <div key={index} className="space-y-1">
                <h4 className="font-medium text-pink-300 flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  {feature}
                </h4>
                <p className="text-gray-300 text-sm pl-6">{description}</p>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <div className="bg-slate-800/70 border border-pink-500/30 rounded-lg p-6 max-w-3xl mx-auto">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Crown className="w-5 h-5 text-pink-400" />
          会员常见问题
        </h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-pink-300 mb-1">如何订阅会员？</h4>
            <p className="text-gray-300 text-sm">
              选择适合您的会员方案，点击"立即订阅"或"选择此方案"按钮，按照提示完成支付即可成为会员。
            </p>
          </div>
          <div>
            <h4 className="font-medium text-pink-300 mb-1">会员可以随时取消吗？</h4>
            <p className="text-gray-300 text-sm">
              是的，您可以随时在账户设置中取消会员订阅。取消后，您的会员资格将持续到当前计费周期结束。
            </p>
          </div>
          <div>
            <h4 className="font-medium text-pink-300 mb-1">如何升级或降级会员方案？</h4>
            <p className="text-gray-300 text-sm">
              您可以在账户设置中的"会员管理"页面升级或降级您的会员方案。升级将立即生效，降级将在当前计费周期结束后生效。
            </p>
          </div>
          <div>
            <h4 className="font-medium text-pink-300 mb-1">会员特权有什么限制？</h4>
            <p className="text-gray-300 text-sm">
              不同会员方案的特权有不同的使用限制，例如线上活动参与次数、专家咨询次数等。详细限制请参考会员方案说明。
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
