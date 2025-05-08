"use client"

import type React from "react"

import { useState, useCallback, memo } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react"
import { usePreferences } from "@/contexts/preferences-context"

interface ThemeGalleryProps {
  title: string
  images: {
    url: string
    alt: string
  }[]
}

const ThemeGallery = memo(({ title, images }: ThemeGalleryProps) => {
  const { reducedMotion } = usePreferences()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }, [images.length])

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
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
      nextImage()
    }

    if (touchStart - touchEnd < -50) {
      // 向右滑动
      prevImage()
    }
  }, [touchStart, touchEnd, nextImage, prevImage])

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div
        className="relative overflow-hidden rounded-lg bg-gray-100 aspect-[3/4] max-h-[600px]"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {images.map((image, index) => (
          <motion.div
            key={index}
            className={`absolute inset-0 ${index === currentIndex ? "z-10" : "z-0"}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentIndex ? 1 : 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.5 }}
          >
            <img
              src={image.url || "/placeholder.svg"}
              alt={image.alt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>
        ))}

        <button
          onClick={() => setIsModalOpen(true)}
          className="absolute top-4 right-4 z-20 bg-white/80 p-2 rounded-full hover:bg-white transition-colors"
          aria-label="查看全尺寸"
        >
          <Maximize2 className="w-5 h-5" />
        </button>

        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 p-2 rounded-full hover:bg-white transition-colors"
          aria-label="上一张图片"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 p-2 rounded-full hover:bg-white transition-colors"
          aria-label="下一张图片"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex ? "bg-white" : "bg-white/50"
              }`}
              aria-label={`跳转到图片 ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`relative rounded-md overflow-hidden aspect-[3/4] ${
              index === currentIndex ? "ring-2 ring-offset-2 ring-pink-500" : ""
            }`}
            aria-label={`选择图片 ${index + 1}`}
          >
            <img
              src={image.url || "/placeholder.svg"}
              alt={image.alt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <img
              src={images[currentIndex].url || "/placeholder.svg"}
              alt={images[currentIndex].alt}
              className="w-full h-full object-contain"
            />
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 bg-white/80 p-2 rounded-full hover:bg-white transition-colors"
              aria-label="关闭"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation()
                    setCurrentIndex(index)
                  }}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentIndex ? "bg-white" : "bg-white/50"
                  }`}
                  aria-label={`跳转到图片 ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
})

ThemeGallery.displayName = "ThemeGallery"

const FashionGallery = () => {
  const { reducedMotion } = usePreferences()

  const redOutfits = [
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7751744373023_.pic_hd.jpg-xU14bjI70tUVawcL6ZEzQNKnWOC7bs.jpeg",
      alt: "红色西装搭配金色配饰的专业装扮",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7721744373020_.pic_hd.jpg-H0ifMZQSB57CUKoBlg4hzX2bLOjaAo.jpeg",
      alt: "红色西装搭配金色珠宝",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7731744373021_.pic_hd.jpg-lDBmXfGKgbMVMp16zi8EfND55cNhmG.jpeg",
      alt: "红色西装搭配层叠金色项链",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7741744373022_.pic_hd.jpg-vG3JrMPudhZIFBm5y1ADY60Sj6Fh4z.jpeg",
      alt: "红色西装搭配金色配饰",
    },
  ]

  const yellowOutfits = [
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7671744373016_.pic_hd.jpg-Qc203Xlt3TPkgKc3wzGMWN8qcFlJ4Z.jpeg",
      alt: "黄色西装和裤子搭配白色上衣",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7691744373018_.pic_hd.jpg-ozVGHqwkmFfX2Q9vRWBerrogwHxM3f.jpeg",
      alt: "黄色西装搭配金色配饰",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7711744373020_.pic_hd.jpg-Ni6iptKhjxpbxCMyUheJq9AHA0qXey.jpeg",
      alt: "黄色西装和裤子套装",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7701744373019_.pic_hd.jpg-jl9N1O0DGxO9pdH4sjzkalxrtIaQuU.jpeg",
      alt: "黄色西装搭配金色配饰",
    },
  ]

  const leatherOutfits = [
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7791744373027_.pic_hd.jpg-2zMFqzSoabBtBe11DEBIRYrQyJ6UjH.jpeg",
      alt: "白色皮革夹克搭配黑色上衣",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7781744373026_.pic_hd.jpg-nTcjv7qqHyM0KAC3aFiaOtvAz77NAb.jpeg",
      alt: "棕色皮革夹克搭配白色衬衫",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7801744373028_.pic_hd.jpg-9fQxAEyvY99cyXWucacndSDSAxiE9R.jpeg",
      alt: "米色西装外套搭配白色衬衫和黑色上衣",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7771744373025_.pic_hd.jpg-leDUCqDrApd9Tks9EIqlwf7UO8HUNY.jpeg",
      alt: "棕色皮革夹克搭配黑色上衣",
    },
  ]

  const plaidOutfits = [
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7831744373031_.pic_hd.jpg-Y1hjR2J9QnWWB1yoyNO01UNwLjcfvC.jpeg",
      alt: "黑白格纹衬衫户外造型",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7841744373032_.pic_hd.jpg-kcSnc6a2uXhZkixBGiG65LlQeEHWKr.jpeg",
      alt: "黑白格纹衬衫夜景造型",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7811744373029_.pic_hd.jpg-xBBA1CpKFbLW7VSL5y7FeYa93P79xp.jpeg",
      alt: "黑白格纹衬衫户外街景造型",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7821744373030_.pic_hd.jpg-YaSLtjzkWiqDAYnUGOZqldD942INsG.jpeg",
      alt: "黑白格纹衬衫树景背景造型",
    },
  ]

  return (
    <div className="container mx-auto py-8 px-4">
      <motion.div
        className="space-y-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reducedMotion ? 0.1 : 0.5 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ThemeGallery title="红色主题系列" images={redOutfits} />
          <ThemeGallery title="黄色主题系列" images={yellowOutfits} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ThemeGallery title="皮革外套系列" images={leatherOutfits} />
          <ThemeGallery title="格纹衬衫系列" images={plaidOutfits} />
        </div>
      </motion.div>

      <div className="mt-12 text-center text-gray-500">
        <p>更多精彩主题系列，敬请期待</p>
      </div>
    </div>
  )
}

export default memo(FashionGallery)
