"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Check, ArrowRight, Building, Users, Lightbulb, Gift, MessageSquare } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface EnterpriseService {
  id: string
  title: string
  description: string
  features: string[]
  icon: React.ReactNode
  isPopular: boolean
}

export function EnterpriseServices() {
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false)
  const [contactName, setContactName] = useState("")
  const [contactEmail, setContactEmail] = useState("")
  const [contactCompany, setContactCompany] = useState("")
  const [contactService, setContactService] = useState("")
  const [contactMessage, setContactMessage] = useState("")

  const services: EnterpriseService[] = [
    {
      id: "culture-consulting",
      title: "企业文化咨询",
      description: "基于河洛文化理念，为企业提供文化建设咨询服务，帮助企业构建独特的文化体系。",
      features: [
        "企业文化现状评估",
        "基于传统文化的企业价值观设计",
        "企业文化落地方案制定",
        "员工文化培训计划",
        "文化建设效果评估",
      ],
      icon: <Building className="w-10 h-10" />,
      isPopular: true,
    },
    {
      id: "team-building",
      title: "文化主题团建",
      description: "结合传统文化元素，设计独特的团队建设活动，增强团队凝聚力与文化认同感。",
      features: ["传统文化体验活动", "团队协作文化工作坊", "文化创意团队挑战", "定制化团建方案", "专业团建引导师"],
      icon: <Users className="w-10 h-10" />,
      isPopular: false,
    },
    {
      id: "creative-design",
      title: "文化创意设计",
      description: "将河洛文化元素融入企业品牌设计，打造具有文化底蕴的企业形象。",
      features: ["文化元素品牌设计", "企业文化视觉系统", "文化主题空间设计", "文化创意产品开发", "文化IP打造"],
      icon: <Lightbulb className="w-10 h-10" />,
      isPopular: false,
    },
    {
      id: "custom-gifts",
      title: "企业定制礼品",
      description: "基于河洛文化元素，为企业定制独特的礼品方案，适用于客户礼赠、员工福利等场景。",
      features: ["文化主题礼品定制", "企业专属礼品设计", "节日礼品方案", "VIP客户礼赠计划", "礼品包装与配送服务"],
      icon: <Gift className="w-10 h-10" />,
      isPopular: true,
    },
  ]

  const handleSubmit = () => {
    // 实际应用中这里会提交表单
    console.log("提交咨询:", {
      name: contactName,
      email: contactEmail,
      company: contactCompany,
      service: contactService,
      message: contactMessage,
    })
    setContactName("")
    setContactEmail("")
    setContactCompany("")
    setContactService("")
    setContactMessage("")
    setIsContactDialogOpen(false)
  }

  return (
    <div className="space-y-8">
      <motion.div
        className="bg-slate-800/70 border border-pink-500/30 rounded-lg p-6 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-pink-400" />
          企业文化定制服务
        </h3>
        <p className="text-gray-300 mb-4">
          我们提供基于河洛文化的企业服务，帮助企业将传统文化精髓融入现代企业管理与品牌建设中，打造独特的企业文化与品牌形象。
        </p>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-pink-400" />
            <span className="text-gray-300 text-sm">专业文化顾问团队</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-pink-400" />
            <span className="text-gray-300 text-sm">定制化解决方案</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-pink-400" />
            <span className="text-gray-300 text-sm">全程项目跟踪</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-pink-400" />
            <span className="text-gray-300 text-sm">效果评估与优化</span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card
              className={`bg-slate-800/50 border-pink-500/20 hover:border-pink-500/50 transition-colors overflow-hidden h-full ${
                service.isPopular ? "border-pink-500 shadow-lg shadow-pink-500/20" : ""
              }`}
            >
              {service.isPopular && (
                <div className="bg-pink-500 text-white text-center py-1 text-sm font-medium">热门服务</div>
              )}
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-md ${service.isPopular ? "bg-pink-500/20" : "bg-slate-700/50"}`}>
                      {service.icon}
                    </div>
                    <CardTitle className="text-xl text-white">{service.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pb-2">
                <p className="text-gray-300 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-4">
                <Button
                  className={`w-full ${service.isPopular ? "bg-pink-500 hover:bg-pink-600" : ""}`}
                  variant={service.isPopular ? "default" : "outline"}
                  onClick={() => {
                    setContactService(service.title)
                    setIsContactDialogOpen(true)
                  }}
                >
                  咨询此服务
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* 成功案例 */}
      <motion.div
        className="mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <h3 className="text-2xl font-bold mb-6 text-pink-300">成功案例</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              company: "科技创新公司",
              service: "企业文化咨询",
              result: "通过融入河图洛书的数理哲学思想，帮助企业建立了创新与秩序并重的企业文化，员工满意度提升30%。",
              image: "/modern-tech-office.png",
            },
            {
              company: "传统制造企业",
              service: "文化创意设计",
              result: "将梅花元素融入企业品牌设计，打造了兼具传统底蕴与现代感的品牌形象，品牌认知度提升40%。",
              image: "/modern-manufacturing-facility.png",
            },
            {
              company: "金融服务集团",
              service: "企业定制礼品",
              result: "为VIP客户定制了融合李氏文化元素的高端礼品，客户满意度达95%，成功提升了品牌忠诚度。",
              image: "/finance-growth.png",
            },
          ].map((case_, index) => (
            <Card key={index} className="bg-slate-800/30 border-pink-500/10 hover:border-pink-500/30 transition-colors">
              <div className="aspect-video overflow-hidden">
                <img
                  src={case_.image || "/placeholder.svg"}
                  alt={case_.company}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-4">
                <h4 className="font-medium text-white mb-1">{case_.company}</h4>
                <Badge className="mb-2">{case_.service}</Badge>
                <p className="text-gray-300 text-sm">{case_.result}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* 咨询表单弹窗 */}
      <Dialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen}>
        <DialogContent className="bg-slate-800 border-pink-500/30 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-pink-400" />
              企业服务咨询
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label htmlFor="contact-name" className="text-sm font-medium text-gray-300">
                您的姓名
              </label>
              <Input
                id="contact-name"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="请输入您的姓名"
                className="bg-slate-700 border-pink-500/30"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-email" className="text-sm font-medium text-gray-300">
                电子邮箱
              </label>
              <Input
                id="contact-email"
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="请输入您的电子邮箱"
                className="bg-slate-700 border-pink-500/30"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-company" className="text-sm font-medium text-gray-300">
                公司名称
              </label>
              <Input
                id="contact-company"
                value={contactCompany}
                onChange={(e) => setContactCompany(e.target.value)}
                placeholder="请输入您的公司名称"
                className="bg-slate-700 border-pink-500/30"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-service" className="text-sm font-medium text-gray-300">
                咨询服务
              </label>
              <Select value={contactService} onValueChange={setContactService}>
                <SelectTrigger className="bg-slate-700 border-pink-500/30">
                  <SelectValue placeholder="选择咨询服务" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-pink-500/30">
                  <SelectItem value="企业文化咨询">企业文化咨询</SelectItem>
                  <SelectItem value="文化主题团建">文化主题团建</SelectItem>
                  <SelectItem value="文化创意设计">文化创意设计</SelectItem>
                  <SelectItem value="企业定制礼品">企业定制礼品</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-message" className="text-sm font-medium text-gray-300">
                咨询内容
              </label>
              <Textarea
                id="contact-message"
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                placeholder="请简要描述您的需求..."
                className="bg-slate-700 border-pink-500/30 min-h-[100px]"
              />
            </div>
            <Button
              onClick={handleSubmit}
              className="w-full bg-pink-500 hover:bg-pink-600"
              disabled={!contactName.trim() || !contactEmail.trim() || !contactCompany.trim() || !contactService}
            >
              提交咨询
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="flex justify-center mt-12">
        <Button
          className="bg-pink-500 hover:bg-pink-600 text-lg px-8 py-6 h-auto"
          onClick={() => setIsContactDialogOpen(true)}
        >
          <Briefcase className="w-5 h-5 mr-2" />
          联系我们，获取定制方案
        </Button>
      </div>
    </div>
  )
}
