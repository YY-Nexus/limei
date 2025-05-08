"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { LayoutWrapper } from "../layout-wrapper"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Smartphone, Tablet, RotateCw, Download, QrCode } from "lucide-react"
import { MobileAppPreview } from "@/components/mobile/mobile-app-preview"
import { TabletAppPreview } from "@/components/mobile/tablet-app-preview"

export default function MobilePreviewPage() {
  const [deviceType, setDeviceType] = useState<"smartphone" | "tablet">("smartphone")
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait")

  return (
    <LayoutWrapper>
      <main className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white relative z-10 pt-20">
        <div className="container mx-auto px-4 py-12">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold text-pink-300 mb-4">移动应用预览</h1>
            <p className="text-gray-300 max-w-2xl mx-auto">
              体验我们的移动应用界面，让用户随时随地探索河洛文化的魅力。下方预览展示了应用在不同设备上的外观。
            </p>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-8">
            <motion.div
              className="md:w-1/4 space-y-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="bg-slate-800/50 border-pink-500/20">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-semibold text-white">设备选择</h3>
                  <Tabs defaultValue="smartphone" value={deviceType} onValueChange={(v) => setDeviceType(v as any)}>
                    <TabsList className="grid grid-cols-2 bg-slate-700/50">
                      <TabsTrigger value="smartphone" className="flex items-center gap-2">
                        <Smartphone className="w-4 h-4" />
                        手机
                      </TabsTrigger>
                      <TabsTrigger value="tablet" className="flex items-center gap-2">
                        <Tablet className="w-4 h-4" />
                        平板
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>

                  <div className="pt-4">
                    <h3 className="text-lg font-semibold text-white mb-3">屏幕方向</h3>
                    <Button
                      variant="outline"
                      className="w-full flex items-center justify-center gap-2"
                      onClick={() => setOrientation(orientation === "portrait" ? "landscape" : "portrait")}
                    >
                      <RotateCw className="w-4 h-4" />
                      {orientation === "portrait" ? "切换到横屏" : "切换到竖屏"}
                    </Button>
                  </div>

                  <div className="pt-4 space-y-3">
                    <h3 className="text-lg font-semibold text-white">下载应用</h3>
                    <Button className="w-full bg-pink-500 hover:bg-pink-600 flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" />
                      下载安卓应用
                    </Button>
                    <Button className="w-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" />
                      下载iOS应用
                    </Button>
                    <div className="pt-2 flex justify-center">
                      <div className="p-3 bg-white rounded-md">
                        <QrCode className="w-24 h-24 text-slate-900" />
                      </div>
                    </div>
                    <p className="text-xs text-center text-gray-400">扫描二维码下载应用</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-pink-500/20">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">应用特点</h3>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-pink-400 font-bold">•</span>
                      <span>离线访问核心内容，随时随地探索河洛文化</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-pink-400 font-bold">•</span>
                      <span>针对移动设备优化的界面，提供流畅的浏览体验</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-pink-400 font-bold">•</span>
                      <span>推送通知，及时获取最新文化内容和活动信息</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-pink-400 font-bold">•</span>
                      <span>AR功能，扫描实物获取相关文化知识</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-pink-400 font-bold">•</span>
                      <span>语音导览，解放双手，聆听文化故事</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              className="md:w-3/4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex items-center justify-center h-full">
                {deviceType === "smartphone" ? (
                  <MobileAppPreview orientation={orientation} />
                ) : (
                  <TabletAppPreview orientation={orientation} />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </LayoutWrapper>
  )
}
