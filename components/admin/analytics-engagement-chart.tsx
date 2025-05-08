"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

export function AnalyticsEngagementChart() {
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

    // 模拟数据
    const days = 30
    const avgTimeOnPage = Array.from({ length: days }, () => Math.random() * 5 + 2) // 2-7分钟
    const bounceRate = Array.from({ length: days }, () => Math.random() * 30 + 20) // 20-50%

    // 绘制图表
    const drawChart = () => {
      if (!ctx) return

      // 清除画布
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const width = canvas.width
      const height = canvas.height
      const padding = 40
      const chartWidth = width - padding * 2
      const chartHeight = height - padding * 2

      // 找出最大值
      const maxTimeValue = Math.max(...avgTimeOnPage) * 1.1
      const maxBounceValue = Math.max(...bounceRate) * 1.1

      // 绘制网格和标签
      ctx.strokeStyle = "rgba(255, 255, 255, 0.1)"
      ctx.fillStyle = "rgba(255, 255, 255, 0.6)"
      ctx.font = "10px Arial"
      ctx.textAlign = "right"

      // 左侧Y轴 - 平均停留时间
      for (let i = 0; i <= 4; i++) {
        const y = padding + (chartHeight / 4) * i
        const value = Math.round((maxTimeValue - (maxTimeValue / 4) * i) * 10) / 10

        ctx.beginPath()
        ctx.moveTo(padding, y)
        ctx.lineTo(width - padding, y)
        ctx.stroke()

        ctx.fillText(`${value}分钟`, padding - 5, y + 3)
      }

      // 右侧Y轴 - 跳出率
      ctx.textAlign = "left"
      for (let i = 0; i <= 4; i++) {
        const y = padding + (chartHeight / 4) * i
        const value = Math.round(maxBounceValue - (maxBounceValue / 4) * i)

        ctx.fillText(`${value}%`, width - padding + 5, y + 3)
      }

      // X轴标签
      ctx.textAlign = "center"
      for (let i = 0; i <= 6; i++) {
        const x = padding + (chartWidth / 6) * i
        const day = Math.floor((days / 6) * i)

        ctx.beginPath()
        ctx.moveTo(x, padding)
        ctx.lineTo(x, height - padding)
        ctx.stroke()

        if (i < 6) {
          ctx.fillText(`Day ${day + 1}`, x, height - padding + 15)
        }
      }

      // 绘制平均停留时间线
      ctx.strokeStyle = "rgba(16, 185, 129, 0.8)" // 绿色
      ctx.lineWidth = 2
      ctx.beginPath()
      for (let i = 0; i < days; i++) {
        const x = padding + (chartWidth / (days - 1)) * i
        const y = padding + chartHeight - (chartHeight * avgTimeOnPage[i]) / maxTimeValue
        if (i === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }
      ctx.stroke()

      // 绘制跳出率线
      ctx.strokeStyle = "rgba(239, 68, 68, 0.8)" // 红色
      ctx.lineWidth = 2
      ctx.beginPath()
      for (let i = 0; i < days; i++) {
        const x = padding + (chartWidth / (days - 1)) * i
        const y = padding + chartHeight - (chartHeight * bounceRate[i]) / maxBounceValue
        if (i === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }
      ctx.stroke()

      // 绘制图例
      ctx.fillStyle = "rgba(255, 255, 255, 0.8)"
      ctx.textAlign = "left"
      ctx.font = "12px Arial"

      // 平均停留时间图例
      ctx.fillStyle = "rgba(16, 185, 129, 0.8)"
      ctx.fillRect(width - padding - 140, padding - 20, 12, 6)
      ctx.fillStyle = "rgba(255, 255, 255, 0.8)"
      ctx.fillText("平均停留时间", width - padding - 120, padding - 16)

      // 跳出率图例
      ctx.fillStyle = "rgba(239, 68, 68, 0.8)"
      ctx.fillRect(width - padding - 140, padding - 10, 12, 6)
      ctx.fillStyle = "rgba(255, 255, 255, 0.8)"
      ctx.fillText("跳出率", width - padding - 120, padding - 6)
    }

    drawChart()

    // 监听窗口大小变化
    window.addEventListener("resize", drawChart)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("resize", drawChart)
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
