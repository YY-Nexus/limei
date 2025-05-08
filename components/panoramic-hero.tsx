"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button3d } from "@/components/ui/button-3d"
import { ArrowDown } from "lucide-react"

export function PanoramicHero() {
  const [scrollY, setScrollY] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  // 监听滚动事件
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // 图片加载完成
  useEffect(() => {
    const img = new Image()
    img.src =
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/360%E5%BA%A6%E7%8E%AF%E7%BB%95%E5%BC%8F3D%E5%BA%AD%E9%99%A2%E5%9C%BA%E6%99%AF%EF%BC%8C%E6%A2%85%E8%8A%B1%E6%A0%91%E5%86%A0%E5%BD%A2%E6%88%90%E7%90%83%E5%BD%A2%E7%BB%BD%E6%94%BE%E7%BB%93%E6%9E%84%EF%BC%8C%E4%B9%A6%E6%B3%95%E6%96%87%E5%AD%97%E7%8E%AF%E7%BB%95%E6%A0%91%E5%B9%B2%E8%9E%BA%E6%97%8B%E4%B8%8A%E5%8D%87%EF%BC%8C%E5%8F%A4%E7%90%B4%E9%9D%A2%E6%9D%BF%E5%B1%95%E7%8E%B0%E6%9C%A8%E7%BA%B9%E7%BB%86%E8%8A%82%EF%BC%8C%E6%B0%B4%E5%A2%A8%E8%83%8C%E6%99%AF%E5%B1%82%E5%8F%A0%E4%B8%83%E9%87%8D%E5%B1%B1%E5%B3%A6%EF%BC%8CRedshift%E6%B8%B2%E6%9F%9316K%E7%94%B5%E5%BD%B1%E7%BA%A7%E7%94%BB%E8%B4%A8.png-g5ww32pLxVRO1WaSq3eGDyILLGQc5c.jpeg"
    img.onload = () => setIsLoaded(true)
  }, [])

  // 平滑滚动到下一部分
  const scrollToNextSection = () => {
    const heritageSection = document.getElementById("heritage")
    if (heritageSection) {
      heritageSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 背景图片 */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/360%E5%BA%A6%E7%8E%AF%E7%BB%95%E5%BC%8F3D%E5%BA%AD%E9%99%A2%E5%9C%BA%E6%99%AF%EF%BC%8C%E6%A2%85%E8%8A%B1%E6%A0%91%E5%86%A0%E5%BD%A2%E6%88%90%E7%90%83%E5%BD%A2%E7%BB%BD%E6%94%BE%E7%BB%93%E6%9E%84%EF%BC%8C%E4%B9%A6%E6%B3%95%E6%96%87%E5%AD%97%E7%8E%AF%E7%BB%95%E6%A0%91%E5%B9%B2%E8%9E%BA%E6%97%8B%E4%B8%8A%E5%8D%87%EF%BC%8C%E5%8F%A4%E7%90%B4%E9%9D%A2%E6%9D%BF%E5%B1%95%E7%8E%B0%E6%9C%A8%E7%BA%B9%E7%BB%86%E8%8A%82%EF%BC%8C%E6%B0%B4%E5%A2%A8%E8%83%8C%E6%99%AF%E5%B1%82%E5%8F%A0%E4%B8%83%E9%87%8D%E5%B1%B1%E5%B3%A6%EF%BC%8CRedshift%E6%B8%B2%E6%9F%9316K%E7%94%B5%E5%BD%B1%E7%BA%A7%E7%94%BB%E8%B4%A8.png-g5ww32pLxVRO1WaSq3eGDyILLGQc5c.jpeg)`,
          opacity: isLoaded ? 1 : 0,
          transition: "opacity 1s ease-in-out",
          transform: `scale(${1 + scrollY * 0.0005}) translateY(${scrollY * 0.5}px)`,
        }}
      />

      {/* 渐变遮罩 */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-transparent to-slate-900/90" />

      {/* 内容 */}
      <div className="container relative z-10 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-pink-500 to-purple-600">
              河洛文明 · 木子木每
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            传承千年智慧，融合现代科技，展现中华文化之美
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12"
        >
          <Button3d onClick={scrollToNextSection} className="px-6 py-3 text-lg">
            探索更多
            <ArrowDown className="ml-2 w-5 h-5 animate-bounce" />
          </Button3d>
        </motion.div>
      </div>

      {/* 加载状态 */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900">
          <div className="text-pink-400 text-xl">加载中...</div>
        </div>
      )}
    </section>
  )
}
