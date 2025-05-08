"use client"

import type React from "react"

import { useState, useEffect, useCallback, memo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { usePreferences } from "@/contexts/preferences-context"

interface CarouselImage {
  url: string
  alt: string
  color: string
}

const AlternatingCarousel = () => {
  const { reducedMotion } = usePreferences()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  // 交叉排列的图片数组
  const images: CarouselImage[] = [
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7901744373037_.pic_hd.jpg-UbpWrTPXzbqi7zqI634HSmocwHn31U.jpeg",
      alt: "白色西装套装",
      color: "white",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7881744373035_.pic_hd.jpg-jtE5guGFQJitVO1Nv2O5Pf6ktapMar.jpeg",
      alt: "绿色西装套装夜景",
      color: "green",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7891744373036_.pic_hd.jpg-yVhS2aFCprau9FwopsbJzgTYbYwevq.jpeg",
      alt: "白色西装套装特写",
      color: "white",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7861744373034_.pic_hd.jpg-UfjRY9jlwvBHOg71ZVvgjgeyHM0Nbl.jpeg",
      alt: "绿色西装套装侧面",
      color: "green",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7941744373041_.pic_hd.jpg-Kj65z44gGG1XNGREkmGBt2yV1soqUo.jpeg",
      alt: "粉色三件套西装",
      color: "pink",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7871744373034_.pic_hd.jpg-x6tj8dEnRV7zPpfiQhrz9hI3iyEsNW.jpeg",
      alt: "绿色西装套装正面",
      color: "green",
    },
  ]

  // 预加载图片
  useEffect(() => {
    const preloadImages = async () => {
      const promises = images.map((image) => {
        return new Promise((resolve) => {
          const img = new Image()
          img.src = image.url
          img.onload = () => resolve(true)
          img.onerror = () => resolve(false)
        })
      })

      await Promise.all(promises)
      setIsLoaded(true)
    }

    preloadImages()
  }, [])

  // 自动轮播
  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isAutoPlaying && isLoaded) {
      interval = setInterval(() => {
        nextSlide()
      }, 3000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [currentIndex, isAutoPlaying, isLoaded])

  // 当用户与轮播交互时暂停自动播放
  const pauseAutoPlay = useCallback(() => {
    setIsAutoPlaying(false)
    // 5秒后恢复自动播放
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }, [])

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1))
  }, [images.length])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1))
  }, [images.length])

  // 触摸滑动处理
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }, [])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }, [])

  const handleTouchEnd = useCallback(() => {
    if (touchStart - touchEnd > 50) {
      // 向左滑动
      nextSlide()
      pauseAutoPlay()
    }

    if (touchStart - touchEnd < -50) {
      // 向右滑动
      prevSlide()
      pauseAutoPlay()
    }
  }, [touchStart, touchEnd, nextSlide, prevSlide, pauseAutoPlay])

  // 获取当前图片的颜色主题
  const currentColor = images[currentIndex].color

  // 根据颜色主题设置指示器颜色
  const getIndicatorColor = useCallback((color: string) => {
    switch (color) {
      case "white":
        return "bg-white"
      case "green":
        return "bg-lime-500"
      case "pink":
        return "bg-pink-300"
      default:
        return "bg-gray-300"
    }
  }, [])

  // 根据颜色主题设置按钮颜色
  const getButtonColor = useCallback((color: string) => {
    switch (color) {
      case "white":
        return "bg-white/80 text-gray-800 hover:bg-white"
      case "green":
        return "bg-lime-500/80 text-white hover:bg-lime-500"
      case "pink":
        return "bg-pink-300/80 text-white hover:bg-pink-300"
      default:
        return "bg-gray-300/80 text-gray-800 hover:bg-gray-300"
    }
  }, [])

  if (!isLoaded) {
    return (
      <div className="relative w-full max-w-3xl mx-auto overflow-hidden rounded-lg bg-slate-800 aspect-[3/4] md:aspect-[4/5] flex items-center justify-center">
        <div className="text-pink-300">加载中...</div>
      </div>
    )
  }

  return (
    <div className="relative w-full max-w-3xl mx-auto overflow-hidden rounded-lg">
      <div
        className="relative aspect-[3/4] md:aspect-[4/5] w-full"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.5 }}
            className="absolute inset-0"
          >
            <img
              src={images[currentIndex].url || "/placeholder.svg"}
              alt={images[currentIndex].alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <p className="text-white text-center font-medium">{images[currentIndex].alt}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 导航按钮 */}
      <button
        className={`absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full ${getButtonColor(currentColor)} shadow-lg z-10`}
        onClick={() => {
          prevSlide()
          pauseAutoPlay()
        }}
        aria-label="上一张"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full ${getButtonColor(currentColor)} shadow-lg z-10`}
        onClick={() => {
          nextSlide()
          pauseAutoPlay()
        }}
        aria-label="下一张"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* 指示器 */}
      <div className="absolute bottom-12 left-0 right-0 flex justify-center space-x-2 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? `w-4 ${getIndicatorColor(images[index].color)}` : "bg-white/50"
            }`}
            onClick={() => {
              setCurrentIndex(index)
              pauseAutoPlay()
            }}
            aria-label={`跳转到图片 ${index + 1}`}
          />
        ))}
      </div>

      {/* 颜色标签 */}
      <div className="absolute top-4 right-4 z-10">
        <span
          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
            currentColor === "white"
              ? "bg-white text-gray-800"
              : currentColor === "green"
                ? "bg-lime-500 text-white"
                : "bg-pink-300 text-white"
          }`}
        >
          {currentColor === "white" ? "白色系列" : currentColor === "green" ? "绿色系列" : "粉色系列"}
        </span>
      </div>
    </div>
  )
}

export default memo(AlternatingCarousel)
