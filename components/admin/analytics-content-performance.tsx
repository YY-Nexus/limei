"use client"

import { motion } from "framer-motion"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

export function AnalyticsContentPerformance() {
  // 模拟内容性能数据
  const contentData = [
    {
      title: "河图洛书的数理哲学解析",
      category: "河图洛书",
      views: 3245,
      avgTimeOnPage: "4:32",
      engagementRate: "8.7%",
      trend: "up",
    },
    {
      title: "梅花三弄：古琴名曲背后的故事",
      category: "梅花意象",
      views: 2876,
      avgTimeOnPage: "5:18",
      engagementRate: "9.2%",
      trend: "up",
    },
    {
      title: "李氏家族与唐朝文化繁荣",
      category: "李氏文化",
      views: 2154,
      avgTimeOnPage: "3:45",
      engagementRate: "7.5%",
      trend: "neutral",
    },
    {
      title: "河洛文化在现代设计中的应用",
      category: "河图洛书",
      views: 1987,
      avgTimeOnPage: "3:12",
      engagementRate: "6.8%",
      trend: "down",
    },
    {
      title: "梅花意象在当代艺术中的表现",
      category: "梅花意象",
      views: 1865,
      avgTimeOnPage: "4:05",
      engagementRate: "8.1%",
      trend: "up",
    },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="w-full">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-slate-800/50">
            <TableHead className="w-[300px]">内容标题</TableHead>
            <TableHead>分类</TableHead>
            <TableHead className="text-right">浏览量</TableHead>
            <TableHead className="text-right">平均停留时间</TableHead>
            <TableHead className="text-right">参与率</TableHead>
            <TableHead className="text-right">趋势</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {contentData.map((content, index) => (
            <TableRow key={index} className="hover:bg-slate-800/50">
              <TableCell className="font-medium">{content.title}</TableCell>
              <TableCell>
                <Badge variant="outline" className="bg-slate-700/50">
                  {content.category}
                </Badge>
              </TableCell>
              <TableCell className="text-right">{content.views.toLocaleString()}</TableCell>
              <TableCell className="text-right">{content.avgTimeOnPage}</TableCell>
              <TableCell className="text-right">{content.engagementRate}</TableCell>
              <TableCell className="text-right">
                {content.trend === "up" ? (
                  <TrendingUp className="w-4 h-4 text-green-400 inline" />
                ) : content.trend === "down" ? (
                  <TrendingDown className="w-4 h-4 text-red-400 inline" />
                ) : (
                  <Minus className="w-4 h-4 text-gray-400 inline" />
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </motion.div>
  )
}
