"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { LayoutWrapper } from "../../layout-wrapper"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import {
  Download,
  Users,
  ShoppingBag,
  Eye,
  Clock,
  BarChart3,
  LineChart,
  PieChart,
  TrendingUp,
  Filter,
} from "lucide-react"
import { AnalyticsVisitorsChart } from "@/components/admin/analytics-visitors-chart"
import { AnalyticsEngagementChart } from "@/components/admin/analytics-engagement-chart"
import { AnalyticsConversionChart } from "@/components/admin/analytics-conversion-chart"
import { AnalyticsContentPerformance } from "@/components/admin/analytics-content-performance"

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState("last-30-days")
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <LayoutWrapper>
      <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-800 text-white relative z-10 pt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-pink-300">数据分析仪表板</h1>
              <p className="text-gray-400 mt-1">监控平台性能，了解用户行为，优化内容策略</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-[180px] bg-slate-800 border-pink-500/30">
                  <SelectValue placeholder="选择时间范围" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-pink-500/30">
                  <SelectItem value="today">今天</SelectItem>
                  <SelectItem value="yesterday">昨天</SelectItem>
                  <SelectItem value="last-7-days">过去7天</SelectItem>
                  <SelectItem value="last-30-days">过去30天</SelectItem>
                  <SelectItem value="this-month">本月</SelectItem>
                  <SelectItem value="last-month">上月</SelectItem>
                  <SelectItem value="custom">自定义范围</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="bg-slate-800 border-pink-500/30">
                <Download className="w-4 h-4 mr-2" />
                导出报告
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              {
                title: "总访问量",
                value: "24,892",
                change: "+12.5%",
                icon: <Eye className="w-5 h-5 text-blue-400" />,
                trend: "up",
              },
              {
                title: "活跃用户",
                value: "3,624",
                change: "+8.2%",
                icon: <Users className="w-5 h-5 text-green-400" />,
                trend: "up",
              },
              {
                title: "平均停留时间",
                value: "4分32秒",
                change: "+2.1%",
                icon: <Clock className="w-5 h-5 text-amber-400" />,
                trend: "up",
              },
              {
                title: "转化率",
                value: "3.8%",
                change: "-0.5%",
                icon: <ShoppingBag className="w-5 h-5 text-pink-400" />,
                trend: "down",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="bg-slate-800/50 border-pink-500/20">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-gray-400 text-sm">{stat.title}</p>
                        <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
                        <p
                          className={`text-xs mt-1 flex items-center ${
                            stat.trend === "up" ? "text-green-400" : "text-red-400"
                          }`}
                        >
                          {stat.trend === "up" ? (
                            <TrendingUp className="w-3 h-3 mr-1" />
                          ) : (
                            <TrendingUp className="w-3 h-3 mr-1 transform rotate-180" />
                          )}
                          {stat.change} 相比上期
                        </p>
                      </div>
                      <div className="p-3 rounded-full bg-slate-700/50">{stat.icon}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
            <TabsList className="bg-slate-800/50 border border-pink-500/30 p-1">
              <TabsTrigger value="overview" className="data-[state=active]:bg-pink-500">
                <BarChart3 className="w-4 h-4 mr-2" />
                总览
              </TabsTrigger>
              <TabsTrigger value="visitors" className="data-[state=active]:bg-pink-500">
                <Users className="w-4 h-4 mr-2" />
                访问者
              </TabsTrigger>
              <TabsTrigger value="engagement" className="data-[state=active]:bg-pink-500">
                <LineChart className="w-4 h-4 mr-2" />
                参与度
              </TabsTrigger>
              <TabsTrigger value="conversion" className="data-[state=active]:bg-pink-500">
                <PieChart className="w-4 h-4 mr-2" />
                转化
              </TabsTrigger>
              <TabsTrigger value="content" className="data-[state=active]:bg-pink-500">
                <Filter className="w-4 h-4 mr-2" />
                内容分析
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card className="bg-slate-800/50 border-pink-500/20">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center">
                      <Users className="w-5 h-5 mr-2 text-blue-400" />
                      访问者趋势
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <AnalyticsVisitorsChart />
                  </CardContent>
                </Card>
                <Card className="bg-slate-800/50 border-pink-500/20">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center">
                      <LineChart className="w-5 h-5 mr-2 text-green-400" />
                      参与度指标
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <AnalyticsEngagementChart />
                  </CardContent>
                </Card>
              </div>
              <Card className="bg-slate-800/50 border-pink-500/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center">
                    <PieChart className="w-5 h-5 mr-2 text-amber-400" />
                    转化漏斗
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <AnalyticsConversionChart />
                </CardContent>
              </Card>
              <Card className="bg-slate-800/50 border-pink-500/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center">
                    <Filter className="w-5 h-5 mr-2 text-pink-400" />
                    内容性能
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <AnalyticsContentPerformance />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="visitors">
              <Card className="bg-slate-800/50 border-pink-500/20">
                <CardHeader>
                  <CardTitle>访问者详细分析</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">此部分显示详细的访问者分析数据，包括地域分布、设备类型、访问来源等。</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="engagement">
              <Card className="bg-slate-800/50 border-pink-500/20">
                <CardHeader>
                  <CardTitle>用户参与度分析</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">此部分显示用户参与度指标，包括页面停留时间、互动率、回访率等。</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="conversion">
              <Card className="bg-slate-800/50 border-pink-500/20">
                <CardHeader>
                  <CardTitle>转化率分析</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">此部分显示转化漏斗和转化率分析，包括注册转化、购买转化、会员订阅等。</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="content">
              <Card className="bg-slate-800/50 border-pink-500/20">
                <CardHeader>
                  <CardTitle>内容性能分析</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">此部分显示内容性能分析，包括热门内容、用户偏好、内容参与度等。</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </LayoutWrapper>
  )
}
