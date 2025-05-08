"use client"

import type React from "react"

import { useEffect, useState } from "react"

interface ImagePreloaderProps {
  imageSrcs: string[]
  onComplete?: () => void
}

export const ImagePreloader: React.FC<ImagePreloaderProps> = ({ imageSrcs, onComplete }) => {
  const [loadedCount, setLoadedCount] = useState(0)

  useEffect(() => {
    if (!imageSrcs.length) return

    let mounted = true
    const images: HTMLImageElement[] = []

    imageSrcs.forEach((src) => {
      const img = new Image()
      img.onload = () => {
        if (!mounted) return
        setLoadedCount((prev) => {
          const newCount = prev + 1
          if (newCount === imageSrcs.length && onComplete) {
            onComplete()
          }
          return newCount
        })
      }
      img.onerror = () => {
        if (!mounted) return
        // 即使加载失败也计数，以避免阻塞
        setLoadedCount((prev) => {
          const newCount = prev + 1
          if (newCount === imageSrcs.length && onComplete) {
            onComplete()
          }
          return newCount
        })
      }
      img.src = src
      images.push(img)
    })

    return () => {
      mounted = false
      // 清理图片对象
      images.forEach((img) => {
        img.onload = null
        img.onerror = null
      })
    }
  }, [imageSrcs, onComplete])

  // 这个组件不渲染任何内容，只负责预加载
  return null
}
