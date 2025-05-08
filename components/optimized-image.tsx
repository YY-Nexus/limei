"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { imageLoader } from "@/lib/image-loader"

interface OptimizedImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  priority?: boolean
  objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down"
  quality?: number
  blurDataURL?: string
  placeholder?: "blur" | "empty"
  sizes?: string
}

export function OptimizedImage({
  src,
  alt,
  width = 800,
  height = 600,
  className = "",
  priority = false,
  objectFit = "cover",
  quality = 75,
  blurDataURL,
  placeholder,
  sizes,
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const imgRef = useRef<HTMLDivElement>(null)

  // 检查图片是否在视口中
  useEffect(() => {
    if (priority) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0.1,
        rootMargin: "200px", // 提前200px加载图片
      },
    )

    if (imgRef.current) {
      observer.observe(imgRef.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [priority])

  // 生成占位符图片URL
  const getPlaceholderUrl = () => {
    if (blurDataURL) return blurDataURL
    return `/placeholder.svg?height=${height}&width=${width}`
  }

  return (
    <div
      ref={imgRef}
      className={`relative overflow-hidden ${className}`}
      style={{ width: "100%", height: "auto", aspectRatio: `${width}/${height}` }}
    >
      {(isVisible || priority) && (
        <Image
          src={src || "/placeholder.svg"}
          alt={alt}
          width={width}
          height={height}
          loader={imageLoader}
          onLoad={() => setIsLoaded(true)}
          priority={priority}
          className={`transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"} object-${objectFit}`}
          quality={quality}
          placeholder={placeholder}
          blurDataURL={getPlaceholderUrl()}
          sizes={sizes || `(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw`}
        />
      )}
      {(!isLoaded || !isVisible) && !priority && (
        <div className="absolute inset-0 bg-slate-800 animate-pulse flex items-center justify-center">
          <span className="sr-only">加载中...</span>
        </div>
      )}
    </div>
  )
}
