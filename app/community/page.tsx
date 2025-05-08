"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { LayoutWrapper } from "../layout-wrapper"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageSquare, Palette, Calendar, TrendingUp } from "lucide-react"
import { ForumSection } from "@/components/community/forum-section"
import { CreativeShowcase } from "@/components/community/creative-showcase"
import { CulturalEvents } from "@/components/community/cultural-events"

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState("forum")

  return (
    <LayoutWrapper>
      <main className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white relative z-10 pt-20">
        <div className="container mx-auto px-4 py-12">
          <motion.h1
            className="text-3xl md:text-4xl font-bold text-center mb-4 text-pink-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            文化社区
          </motion.h1>

          <motion.p
            className="text-center text-gray-300 max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            加入我们的文化社区，与志同道合的文化爱好者交流、分享创作、参与活动
          </motion.p>

          <Tabs defaultValue="forum" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-3 max-w-2xl mx-auto mb-8">
              <TabsTrigger value="forum" className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                <span className="hidden sm:inline">文化交流论坛</span>
                <span className="sm:hidden">论坛</span>
              </TabsTrigger>
              <TabsTrigger value="creative" className="flex items-center gap-2">
                <Palette className="w-4 h-4" />
                <span className="hidden sm:inline">创作分享</span>
                <span className="sm:hidden">创作</span>
              </TabsTrigger>
              <TabsTrigger value="events" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span className="hidden sm:inline">线上文化活动</span>
                <span className="sm:hidden">活动</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="forum" className="mt-6">
              <ForumSection />
            </TabsContent>

            <TabsContent value="creative" className="mt-6">
              <CreativeShowcase />
            </TabsContent>

            <TabsContent value="events" className="mt-6">
              <CulturalEvents />
            </TabsContent>
          </Tabs>

          <motion.div
            className="mt-16 bg-slate-800/50 border border-pink-500/20 rounded-lg p-6 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6 text-pink-400" />
              <h2 className="text-xl font-bold text-white">社区动态</h2>
            </div>
            <div className="space-y-3">
              <p className="text-gray-300 text-sm">
                • <span className="text-pink-300">王文化</span> 发布了新帖子《河图洛书的现代解读》
              </p>
              <p className="text-gray-300 text-sm">
                • <span className="text-pink-300">李艺术</span> 上传了新作品《梅花三弄》书法作品
              </p>
              <p className="text-gray-300 text-sm">
                • 线上讲座《传统文化与现代设计》将于 <span className="text-pink-300">5月15日</span> 举行
              </p>
              <p className="text-gray-300 text-sm">
                • 社区会员已突破 <span className="text-pink-300">5,000</span> 人
              </p>
            </div>
          </motion.div>
        </div>
      </main>
    </LayoutWrapper>
  )
}
