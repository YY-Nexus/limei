"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

export function HeritageLogoDisplay() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    canvas.width = 400
    canvas.height = 400

    // Draw the Hetu Luoshu inspired pattern
    drawHetuLuoshu(ctx)

    // Draw the plum blossom (梅花) pattern
    drawPlumBlossom(ctx)

    // Add the Li (李) character
    drawLiCharacter(ctx)
  }, [])

  const drawHetuLuoshu = (ctx: CanvasRenderingContext2D) => {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.3)"
    ctx.lineWidth = 1

    // Draw the Luoshu 3x3 grid
    for (let i = 1; i < 3; i++) {
      // Horizontal lines
      ctx.beginPath()
      ctx.moveTo(100, 100 + i * 66.67)
      ctx.lineTo(300, 100 + i * 66.67)
      ctx.stroke()

      // Vertical lines
      ctx.beginPath()
      ctx.moveTo(100 + i * 66.67, 100)
      ctx.lineTo(100 + i * 66.67, 300)
      ctx.stroke()
    }

    // Draw the outer square
    ctx.strokeStyle = "rgba(236, 72, 153, 0.6)"
    ctx.lineWidth = 2
    ctx.strokeRect(100, 100, 200, 200)

    // Draw the connecting lines
    ctx.strokeStyle = "rgba(219, 39, 119, 0.4)"
    ctx.beginPath()
    ctx.moveTo(100, 100)
    ctx.lineTo(300, 300)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(300, 100)
    ctx.lineTo(100, 300)
    ctx.stroke()
  }

  const drawPlumBlossom = (ctx: CanvasRenderingContext2D) => {
    const centerX = 200
    const centerY = 200
    const petalLength = 40

    // Draw five petals of plum blossom
    for (let i = 0; i < 5; i++) {
      const angle = (i * 72 * Math.PI) / 180
      const x1 = centerX + petalLength * Math.cos(angle)
      const y1 = centerY + petalLength * Math.sin(angle)

      ctx.fillStyle = "rgba(219, 39, 119, 0.7)"
      ctx.beginPath()
      ctx.ellipse(
        centerX + (petalLength / 2) * Math.cos(angle),
        centerY + (petalLength / 2) * Math.sin(angle),
        petalLength / 2,
        petalLength / 4,
        angle,
        0,
        2 * Math.PI,
      )
      ctx.fill()
    }

    // Draw center of flower
    ctx.fillStyle = "rgba(249, 168, 212, 0.9)"
    ctx.beginPath()
    ctx.arc(centerX, centerY, 10, 0, 2 * Math.PI)
    ctx.fill()
  }

  const drawLiCharacter = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)"
    ctx.font = 'bold 48px "Ma Shan Zheng", serif'
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText("李", 200, 200)
  }

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative"
      >
        <canvas
          ref={canvasRef}
          width="400"
          height="400"
          className="rounded-full bg-slate-900 border-2 border-pink-500/30 shadow-lg shadow-pink-500/20"
        />

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <Sparkles className="w-8 h-8 text-pink-400/70 animate-pulse" />
        </div>
      </motion.div>

      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-pink-600 via-pink-500 to-pink-600 px-6 py-1 rounded-full text-sm font-medium">
        木子木每
      </div>
    </div>
  )
}
