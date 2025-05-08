"use client"

import { useEffect, useRef } from "react"
import { usePreferences } from "@/contexts/preferences-context"

export function CherryBlossomBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { reducedMotion } = usePreferences()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // 设置画布尺寸
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // 樱花粒子
    class Petal {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      opacity: number
      rotation: number
      rotationSpeed: number

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height - canvas.height
        this.size = Math.random() * 10 + 5
        this.speedX = Math.random() * 2 - 1
        this.speedY = Math.random() * 1 + 1
        this.opacity = Math.random() * 0.5 + 0.3
        this.rotation = Math.random() * Math.PI * 2
        this.rotationSpeed = (Math.random() * 2 - 1) * 0.01
      }

      update() {
        this.y += this.speedY
        this.x += this.speedX
        this.rotation += this.rotationSpeed

        if (this.y > canvas.height) {
          this.y = -this.size
          this.x = Math.random() * canvas.width
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save()
        ctx.translate(this.x, this.y)
        ctx.rotate(this.rotation)

        // 绘制樱花瓣
        ctx.fillStyle = `rgba(249, 168, 212, ${this.opacity})`

        // 花瓣形状
        ctx.beginPath()
        ctx.ellipse(0, 0, this.size / 2, this.size, 0, 0, Math.PI * 2)
        ctx.fill()

        // 花瓣中心
        ctx.fillStyle = `rgba(236, 72, 153, ${this.opacity * 0.7})`
        ctx.beginPath()
        ctx.arc(0, 0, this.size / 6, 0, Math.PI * 2)
        ctx.fill()

        ctx.restore()
      }
    }

    // 创建樱花瓣
    const petals: Petal[] = []
    const petalCount = reducedMotion ? 30 : 50

    for (let i = 0; i < petalCount; i++) {
      petals.push(new Petal())
    }

    // 动画循环
    let animationId: number

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      petals.forEach((petal) => {
        petal.update()
        petal.draw(ctx)
      })

      animationId = requestAnimationFrame(animate)
    }

    if (!reducedMotion) {
      animate()
    } else {
      // 如果减少动效，只绘制一次
      petals.forEach((petal) => {
        petal.draw(ctx)
      })
    }

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [reducedMotion])

  return (
    <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-0" aria-hidden="true" />
  )
}
