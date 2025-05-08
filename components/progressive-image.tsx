"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface ProgressiveImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  priority?: boolean
  quality?: number
  sizes?: string
  onLoad?: () => void
}

export function ProgressiveImage({
  src,
  alt,
  width = 800,
  height = 600,
  className,
  priority = false,
  quality = 75,
  sizes,
  onLoad,
}: ProgressiveImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isVisible, setIsVisible] = useState(priority)
  const imgRef = useRef<HTMLDivElement>(null)

  // 检查图片是否在视口中
  useEffect(() => {
    // 如果已经设置为优先加载，则不需要观察
    if (priority) {
      setIsVisible(true)
      return
    }

    // 使用 IntersectionObserver 检测元素是否在视口中
    try {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
          }
        },
        { threshold: 0.1, rootMargin: "200px" },
      )

      if (imgRef.current) {
        observer.observe(imgRef.current)
      }

      return () => {
        if (observer) {
          observer.disconnect()
        }
      }
    } catch (error) {
      // 如果 IntersectionObserver 不可用，则默认显示图片
      console.error("IntersectionObserver error:", error)
      setIsVisible(true)
    }
  }, [priority])

  // 简单的占位符样式
  const placeholderStyle = {
    backgroundColor: "#1e293b",
    width: "100%",
    height: "100%",
  }

  return (
    <div
      ref={imgRef}
      className={cn("relative overflow-hidden", className)}
      style={{ width: "100%", height: "auto", aspectRatio: `${width}/${height}` }}
    >
      {isVisible && (
        <Image
          src={src || "/placeholder.svg"}
          alt={alt}
          width={width}
          height={height}
          quality={quality}
          priority={priority}
          sizes={sizes || "(max-width: 768px) 100vw, 50vw"}
          onLoad={() => {
            setIsLoaded(true)
            if (onLoad) onLoad()
          }}
          className={cn(
            "transition-opacity duration-500",
            isLoaded ? "opacity-100" : "opacity-0",
            "object-cover w-full h-full",
          )}
        />
      )}

      {(!isLoaded || !isVisible) && (
        <div className="absolute inset-0 animate-pulse" style={placeholderStyle} aria-hidden="true">
          <span className="sr-only">加载中...</span>
        </div>
      )}
    </div>
  )
}
