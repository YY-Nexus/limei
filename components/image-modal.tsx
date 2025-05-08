"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface ImageModalProps {
  isOpen: boolean
  onClose: () => void
  images: string[]
  initialIndex: number
  title: string
  description: string
}

export const ImageModal: React.FC<ImageModalProps> = ({
  isOpen,
  onClose,
  images,
  initialIndex,
  title,
  description,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [zoomLevel, setZoomLevel] = useState(1)
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 })

  // 重置状态当模态框打开时
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex)
      setZoomLevel(1)
      setDragPosition({ x: 0, y: 0 })
    }
  }, [isOpen, initialIndex])

  // 键盘导航
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          onClose()
          break
        case "ArrowLeft":
          navigateImage(-1)
          break
        case "ArrowRight":
          navigateImage(1)
          break
        case "+":
          setZoomLevel((prev) => Math.min(prev + 0.25, 3))
          break
        case "-":
          setZoomLevel((prev) => Math.max(prev - 0.25, 1))
          break
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, currentIndex, images.length])

  const navigateImage = (direction: number) => {
    setCurrentIndex((prevIndex) => {
      let newIndex = prevIndex + direction
      if (newIndex < 0) newIndex = images.length - 1
      if (newIndex >= images.length) newIndex = 0
      // 重置缩放和位置
      setZoomLevel(1)
      setDragPosition({ x: 0, y: 0 })
      return newIndex
    })
  }

  const handleZoom = (increase: boolean) => {
    setZoomLevel((prev) => {
      const newZoom = increase ? prev + 0.25 : prev - 0.25
      return Math.max(1, Math.min(3, newZoom))
    })
    // 重置拖动位置当缩放改变时
    setDragPosition({ x: 0, y: 0 })
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={onClose}
        >
          {/* 关闭按钮 */}
          <button
            className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
            onClick={onClose}
          >
            <X className="w-6 h-6" />
          </button>

          {/* 导航按钮 */}
          {images.length > 1 && (
            <>
              <button
                className="absolute left-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                onClick={(e) => {
                  e.stopPropagation()
                  navigateImage(-1)
                }}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                className="absolute right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                onClick={(e) => {
                  e.stopPropagation()
                  navigateImage(1)
                }}
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* 缩放控制 */}
          <div className="absolute bottom-20 right-4 z-10 flex flex-col gap-2">
            <button
              className="p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                handleZoom(true)
              }}
            >
              <ZoomIn className="w-5 h-5" />
            </button>
            <button
              className="p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                handleZoom(false)
              }}
              disabled={zoomLevel <= 1}
            >
              <ZoomOut className="w-5 h-5" />
            </button>
          </div>

          {/* 图片容器 */}
          <motion.div
            className="relative w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.img
              src={images[currentIndex]}
              alt={`${title} - 图片 ${currentIndex + 1}`}
              className="max-w-full max-h-full object-contain"
              style={{
                cursor: zoomLevel > 1 ? "grab" : "default",
              }}
              drag={zoomLevel > 1}
              dragConstraints={{
                left: -200 * (zoomLevel - 1),
                right: 200 * (zoomLevel - 1),
                top: -200 * (zoomLevel - 1),
                bottom: 200 * (zoomLevel - 1),
              }}
              dragElastic={0.1}
              dragMomentum={false}
              onDragStart={() => {
                if (zoomLevel <= 1) return
              }}
              onDrag={(e, info) => {
                if (zoomLevel <= 1) return
                setDragPosition({
                  x: dragPosition.x + info.delta.x,
                  y: dragPosition.y + info.delta.y,
                })
              }}
              animate={{
                scale: zoomLevel,
                x: dragPosition.x,
                y: dragPosition.y,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          </motion.div>

          {/* 图片信息 */}
          <div className="absolute bottom-4 left-0 right-0 bg-black/70 text-white p-4">
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-sm text-gray-300">{description}</p>
            <p className="text-xs text-gray-400 mt-1">
              图片 {currentIndex + 1} / {images.length}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
