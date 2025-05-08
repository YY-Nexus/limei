"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Headset, ChevronRight, Info, Play } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function VrExperience() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [activeTab, setActiveTab] = useState("hetu")
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    canvas.width = canvas.clientWidth
    canvas.height = canvas.clientHeight

    let frameId: number
    let rotation = 0

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Center of the canvas
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2

      if (activeTab === "hetu") {
        drawHetuLuoshu(ctx, centerX, centerY, rotation)
      } else if (activeTab === "plum") {
        drawPlumBlossom(ctx, centerX, centerY, rotation)
      } else if (activeTab === "calligraphy") {
        drawCalligraphy(ctx, centerX, centerY, rotation)
      }

      if (isPlaying) {
        rotation += 0.01
        frameId = requestAnimationFrame(draw)
      }
    }

    draw()

    return () => {
      if (frameId) {
        cancelAnimationFrame(frameId)
      }
    }
  }, [activeTab, isPlaying])

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current
      if (!canvas) return

      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight

      // 重新绘制
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        const centerX = canvas.width / 2
        const centerY = canvas.height / 2

        if (activeTab === "hetu") {
          drawHetuLuoshu(ctx, centerX, centerY, 0)
        } else if (activeTab === "plum") {
          drawPlumBlossom(ctx, centerX, centerY, 0)
        } else if (activeTab === "calligraphy") {
          drawCalligraphy(ctx, centerX, centerY, 0)
        }
      }
    }

    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [activeTab])

  const drawHetuLuoshu = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, rotation: number) => {
    ctx.save()
    ctx.translate(centerX, centerY)
    ctx.rotate(rotation)

    const size = Math.min(centerX, centerY) * 0.8

    // Draw the Luoshu 3x3 grid
    ctx.strokeStyle = "rgba(255, 215, 0, 0.6)"
    ctx.lineWidth = 2
    ctx.strokeRect(-size / 2, -size / 2, size, size)

    for (let i = 1; i < 3; i++) {
      // Horizontal lines
      ctx.beginPath()
      ctx.moveTo(-size / 2, -size / 2 + (i * size) / 3)
      ctx.lineTo(size / 2, -size / 2 + (i * size) / 3)
      ctx.stroke()

      // Vertical lines
      ctx.beginPath()
      ctx.moveTo(-size / 2 + (i * size) / 3, -size / 2)
      ctx.lineTo(-size / 2 + (i * size) / 3, size / 2)
      ctx.stroke()
    }

    // Draw numbers
    const numbers = [4, 9, 2, 3, 5, 7, 8, 1, 6]
    ctx.font = `${size / 6}px Arial`
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const x = -size / 2 + size / 6 + (j * size) / 3
        const y = -size / 2 + size / 6 + (i * size) / 3
        ctx.fillText(numbers[i * 3 + j].toString(), x, y)
      }
    }

    ctx.restore()
  }

  const drawPlumBlossom = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, rotation: number) => {
    ctx.save()
    ctx.translate(centerX, centerY)

    const size = Math.min(centerX, centerY) * 0.4

    // Draw five petals of plum blossom
    for (let i = 0; i < 5; i++) {
      const angle = rotation + (i * 72 * Math.PI) / 180

      ctx.fillStyle = "rgba(220, 20, 60, 0.7)"
      ctx.beginPath()
      ctx.ellipse(size * Math.cos(angle), size * Math.sin(angle), size / 2, size / 4, angle, 0, 2 * Math.PI)
      ctx.fill()
    }

    // Draw center of flower
    ctx.fillStyle = "rgba(255, 215, 0, 0.9)"
    ctx.beginPath()
    ctx.arc(0, 0, size / 4, 0, 2 * Math.PI)
    ctx.fill()

    ctx.restore()
  }

  const drawCalligraphy = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, rotation: number) => {
    ctx.save()
    ctx.translate(centerX, centerY)
    ctx.rotate(rotation * 0.2)

    const size = Math.min(centerX, centerY) * 0.6

    // Draw a stylized "李" character
    ctx.strokeStyle = "rgba(255, 255, 255, 0.9)"
    ctx.lineWidth = size / 15
    ctx.lineCap = "round"
    ctx.lineJoin = "round"

    // Horizontal stroke
    ctx.beginPath()
    ctx.moveTo(-size / 2, -size / 4)
    ctx.lineTo(size / 2, -size / 4)
    ctx.stroke()

    // Vertical stroke
    ctx.beginPath()
    ctx.moveTo(0, -size / 2)
    ctx.lineTo(0, size / 2)
    ctx.stroke()

    // Left diagonal
    ctx.beginPath()
    ctx.moveTo(-size / 3, 0)
    ctx.lineTo(-size / 6, size / 3)
    ctx.stroke()

    // Right diagonal
    ctx.beginPath()
    ctx.moveTo(size / 3, 0)
    ctx.lineTo(size / 6, size / 3)
    ctx.stroke()

    ctx.restore()
  }

  const vrExperiences = [
    {
      id: "hetu",
      title: "河图洛书",
      description: "体验古代数学与哲学的奥秘，探索宇宙规律的数理表达。",
    },
    {
      id: "plum",
      title: "梅花意象",
      description: "感受梅花在中国文化中的象征意义，体验其坚韧与高洁的品格。",
    },
    {
      id: "calligraphy",
      title: "书法艺术",
      description: "沉浸式体验中国书法的艺术魅力，感受笔墨之间的文化精髓。",
    },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 px-4 sm:px-0">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="order-2 lg:order-1"
      >
        <div className="bg-slate-800/70 border border-slate-700 rounded-lg overflow-hidden h-full">
          <div className="relative aspect-video lg:aspect-auto lg:h-full">
            <canvas ref={canvasRef} className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800" />
            <div className="absolute bottom-4 left-4 right-4 flex justify-between">
              <motion.button
                className={`px-3 py-1 rounded-md bg-slate-900/80 border border-slate-700 text-white flex items-center`}
                onClick={() => setIsPlaying(!isPlaying)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isPlaying ? "暂停" : "播放"}
                {isPlaying ? <span className="ml-2 w-4 h-4 block bg-white"></span> : <Play className="ml-2 w-4 h-4" />}
              </motion.button>
              <motion.button
                className="px-3 py-1 rounded-md bg-slate-900/80 border border-slate-700 text-white flex items-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Headset className="mr-2 w-4 h-4" />
                全屏VR
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="order-1 lg:order-2"
      >
        <div className="space-y-4 md:space-y-6">
          <Card className="bg-slate-800/70 border-slate-700">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-red-500 flex items-center justify-center">
                  <Headset className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">VR文化体验</h3>
                  <p className="text-gray-400 text-sm">沉浸式探索中华文化精髓</p>
                </div>
              </div>

              <p className="text-gray-300 mb-4">
                通过先进的VR技术，我们为您提供了一个沉浸式的文化体验空间。在这里，您可以与传统文化进行前所未有的互动，感受河洛文明的智慧与魅力。
              </p>

              <Tabs defaultValue="hetu" value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid grid-cols-3 mb-4">
                  {vrExperiences.map((exp) => (
                    <TabsTrigger key={exp.id} value={exp.id}>
                      {exp.title}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {vrExperiences.map((exp) => (
                  <TabsContent key={exp.id} value={exp.id} className="space-y-4">
                    <motion.div
                      className="bg-slate-900/50 rounded-md p-4 border border-slate-700"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-start space-x-3">
                        <Info className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
                        <p className="text-gray-300 text-sm">{exp.description}</p>
                      </div>
                    </motion.div>

                    <motion.button
                      className="w-full px-4 py-2 rounded-md bg-gradient-to-r from-amber-500 to-red-500 text-white font-medium flex items-center justify-center"
                      whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.2)" }}
                      whileTap={{ scale: 0.98 }}
                    >
                      开始体验
                      <ChevronRight className="ml-2 w-4 h-4" />
                    </motion.button>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/70 border-slate-700">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row items-center justify-between">
                <div className="text-sm text-gray-400 mb-2 sm:mb-0">
                  <span className="text-amber-400 font-medium">提示：</span> 佩戴VR设备可获得最佳体验效果
                </div>
                <div className="text-xs px-2 py-1 bg-amber-500/20 text-amber-300 rounded-full">新功能</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  )
}
