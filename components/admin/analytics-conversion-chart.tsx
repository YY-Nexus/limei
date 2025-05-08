"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

export function AnalyticsConversionChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // 设置画布尺寸
    const resizeCanvas = () => {
      const parent = canvas.parentElement
      if (parent) {
        canvas.width = parent.clientWidth
        canvas.height = 200
      }
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // 模拟数据 - 转化漏斗
    const funnelStages = [
      { name: "访问", value: 24892, color: "rgba(59, 130, 246, 0.8)" }, // 蓝色
      { name: "注册", value: 4328, color: "rgba(16, 185, 129, 0.8)" }, // 绿色
      { name: "浏览商品", value: 2156, color: "rgba(245, 158, 11, 0.8)" }, // 黄色
      { name: "加入购物车", value: 1089, color: "rgba(236, 72, 153, 0.8)" }, // 粉色
      { name: "完成购买", value: 432, color: "rgba(139, 92, 246, 0.8)" }, // 紫色
    ]

    // 绘制漏斗图
    const drawFunnel = () => {
      if (!ctx) return

      // 清除画布
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const width = canvas.width
      const height = canvas.height
      const padding = 40
      const chartWidth = width - padding * 2
      const chartHeight = height - padding * 2

      const maxValue = funnelStages[0].value
      const barHeight = chartHeight / funnelStages.length / 1.5

      // 绘制漏斗条形图
      funnelStages.forEach((stage, index) => {
        const barWidth = (stage.value / maxValue) * chartWidth
        const x = padding + (chartWidth - barWidth) / 2
        const y = padding + index * (chartHeight / funnelStages.length)

        // 绘制条形
        ctx.fillStyle = stage.color
        ctx.fillRect(x, y, barWidth, barHeight)

        // 绘制标签
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)"
        ctx.font = "12px Arial"
        ctx.textAlign = "center"
        ctx.fillText(stage.name, width / 2, y + barHeight / 2 + 4)

        // 绘制数值
        ctx.fillStyle = "rgba(255, 255, 255, 0.7)"
        ctx.font = "10px Arial"
        ctx.textAlign = "left"
        ctx.fillText(stage.value.toString(), x + barWidth + 5, y + barHeight / 2 + 4)

        // 如果不是第一阶段，绘制转化率
        if (index > 0) {
          const conversionRate = Math.round((stage.value / funnelStages[index - 1].value) * 100)
          ctx.fillStyle = "rgba(255, 255, 255, 0.7)"
          ctx.font = "10px Arial"
          ctx.textAlign = "right"
          ctx.fillText(`${conversionRate}%`, x - 5, y + barHeight / 2 + 4)
        }
      })

      // 绘制总体转化率
      const overallRate =
        Math.round((funnelStages[funnelStages.length - 1].value / funnelStages[0].value) * 100 * 10) / 10
      ctx.fillStyle = "rgba(255, 255, 255, 0.9)"
      ctx.font = "14px Arial"
      ctx.textAlign = "center"
      ctx.fillText(`总体转化率: ${overallRate}%`, width / 2, height - padding / 2)
    }

    drawFunnel()

    // 监听窗口大小变化
    window.addEventListener("resize", drawFunnel)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("resize", drawFunnel)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full h-[200px]"
    >
      <canvas ref={canvasRef} className="w-full h-full" />
    </motion.div>
  )
}
