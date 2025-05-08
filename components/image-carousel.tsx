"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight, Maximize } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface ImageCarouselProps {
  images: string[]
  autoplayInterval?: number
  onImageClick?: (index: number) => void
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({ images, autoplayInterval = 5000, onImageClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovering, setIsHovering] = useState(false)
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null)

  // 自动播放
  useEffect(() => {
    if (images.length <= 1) return

    const startAutoplay = () => {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current)
      }

      autoplayTimerRef.current = setInterval(() => {
        if (!isHovering) {
          setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
        }
      }, autoplayInterval)
    }

    startAutoplay()

    return () => {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current)
      }
    }
  }, [images.length, autoplayInterval, isHovering])

  const navigateImage = (direction: number) => {
    let newIndex = currentIndex + direction
    if (newIndex < 0) newIndex = images.length - 1
    if (newIndex >= images.length) newIndex = 0
    setCurrentIndex(newIndex)

    // 重置自动播放计时器
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current)
      autoplayTimerRef.current = setInterval(() => {
        if (!isHovering) {
          setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
        }
      }, autoplayInterval)
    }
  }

  if (images.length === 0) {
    return <div className="w-full h-32 bg-gray-200 rounded-md flex items-center justify-center">无图片</div>
  }

  if (images.length === 1) {
    return (
      <div
        className="relative w-full h-32 rounded-md overflow-hidden group"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <img
          src={images[0] || "/placeholder.svg"}
          alt="图片"
          className="w-full h-full object-cover"
          onClick={() => onImageClick && onImageClick(0)}
        />
        {onImageClick && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
            <button
              className="p-2 bg-white/80 rounded-full text-gray-800 hover:bg-white transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                onImageClick(0)
              }}
            >
              <Maximize className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div
      className="relative w-full h-32 rounded-md overflow-hidden"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`图片 ${currentIndex + 1}`}
          className="absolute inset-0 w-full h-full object-cover cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => onImageClick && onImageClick(currentIndex)}
        />
      </AnimatePresence>

      {/* 导航按钮 */}
      <div
        className={`absolute inset-0 flex items-center justify-between px-2 transition-opacity duration-300 ${isHovering ? "opacity-100" : "opacity-0"}`}
      >
        <button
          className="p-1 bg-white/70 rounded-full text-gray-800 hover:bg-white transition-colors"
          onClick={(e) => {
            e.stopPropagation()
            navigateImage(-1)
          }}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          className="p-1 bg-white/70 rounded-full text-gray-800 hover:bg-white transition-colors"
          onClick={(e) => {
            e.stopPropagation()
            navigateImage(1)
          }}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* 指示器 */}
      <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
        {images.map((_, index) => (
          <button
            key={index}
            className={`w-1.5 h-1.5 rounded-full transition-colors ${index === currentIndex ? "bg-white" : "bg-white/50"}`}
            onClick={(e) => {
              e.stopPropagation()
              setCurrentIndex(index)
            }}
          />
        ))}
      </div>

      {/* 放大按钮 */}
      {onImageClick && (
        <div
          className={`absolute top-2 right-2 transition-opacity duration-300 ${isHovering ? "opacity-100" : "opacity-0"}`}
        >
          <button
            className="p-1 bg-white/70 rounded-full text-gray-800 hover:bg-white transition-colors"
            onClick={(e) => {
              e.stopPropagation()
              onImageClick(currentIndex)
            }}
          >
            <Maximize className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  )
}
