"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

export function AnalyticsVisitorsChart() {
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
    const uniqueVisitors = Array.from({ length: days }, () => Math.floor(Math.random() * 500 + 300))
    const pageViews = uniqueVisitors.map((value) => value + Math.floor(Math.random() * 300 + 100))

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
      const maxValue = Math.max(...pageViews) * 1.1

      // 绘制网格和标签
      ctx.strokeStyle = "rgba(255, 255, 255, 0.1)"
      ctx.fillStyle = "rgba(255, 255, 255, 0.6)"
      ctx.font = "10px Arial"
      ctx.textAlign = "right"

      // 水平网格线和标签
      for (let i = 0; i <= 4; i++) {
        const y = padding + (chartHeight / 4) * i
        const value = Math.round(maxValue - (maxValue / 4) * i)

        ctx.beginPath()
        ctx.moveTo(padding, y)
        ctx.lineTo(width - padding, y)
        ctx.stroke()

        ctx.fillText(value.toString(), padding - 5, y + 3)
      }

      // 垂直网格线和标签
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

      // 绘制页面浏览量线
      ctx.strokeStyle = "rgba(236, 72, 153, 0.8)"
      ctx.lineWidth = 2
      ctx.beginPath()
      for (let i = 0; i < days; i++) {
        const x = padding + (chartWidth / (days - 1)) * i
        const y = padding + chartHeight - (chartHeight * pageViews[i]) / maxValue
        if (i === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }
      ctx.stroke()

      // 绘制页面浏览量区域
      const gradient = ctx.createLinearGradient(0, padding, 0, height - padding)
      gradient.addColorStop(0, "rgba(236, 72, 153, 0.3)")
      gradient.addColorStop(1, "rgba(236, 72, 153, 0)")
      ctx.fillStyle = gradient
      ctx.beginPath()
      for (let i = 0; i < days; i++) {
        const x = padding + (chartWidth / (days - 1)) * i
        const y = padding + chartHeight - (chartHeight * pageViews[i]) / maxValue
        if (i === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }
      ctx.lineTo(padding + chartWidth, height - padding)
      ctx.lineTo(padding, height - padding)
      ctx.closePath()
      ctx.fill()

      // 绘制独立访客线
      ctx.strokeStyle = "rgba(59, 130, 246, 0.8)"
      ctx.lineWidth = 2
      ctx.beginPath()
      for (let i = 0; i < days; i++) {
        const x = padding + (chartWidth / (days - 1)) * i
        const y = padding + chartHeight - (chartHeight * uniqueVisitors[i]) / maxValue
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

      // 页面浏览量图例
      ctx.fillStyle = "rgba(236, 72, 153, 0.8)"
      ctx.fillRect(width - padding - 140, padding - 20, 12, 6)
      ctx.fillStyle = "rgba(255, 255, 255, 0.8)"
      ctx.fillText("页面浏览量", width - padding - 120, padding - 16)

      // 独立访客图例
      ctx.fillStyle = "rgba(59, 130, 246, 0.8)"
      ctx.fillRect(width - padding - 140, padding - 10, 12, 6)
      ctx.fillStyle = "rgba(255, 255, 255, 0.8)"
      ctx.fillText("独立访客", width - padding - 120, padding - 6)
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
