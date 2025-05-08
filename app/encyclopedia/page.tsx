"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Search, Book, History, Sparkles, ArrowRight } from "lucide-react"
import { LayoutWrapper } from "../layout-wrapper"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { LinkHandler } from "@/components/link-handler"
import { ProgressiveImage } from "@/components/progressive-image"

// 定义百科分类
interface Category {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  imageUrl: string
  articleCount: number
}

export default function EncyclopediaPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [loadedImages, setLoadedImages] = useState(0)

  const categories: Category[] = [
    {
      id: "hetu-luoshu",
      title: "河图洛书",
      description: "探索中国古代数理哲学的经典符号，了解其在宇宙观和哲学思想中的重要地位。",
      icon: <Sparkles className="w-5 h-5" />,
      imageUrl:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3D%E6%B0%B4%E5%A2%A8%E9%A3%8E%E6%A0%BC%E5%BA%AD%E9%99%A2%E5%85%A8%E6%99%AF%EF%BC%8C%E7%99%BD%E6%A2%85%E6%9E%9D%E5%B9%B2%E5%91%88%E7%8E%B0%E9%9B%95%E5%88%BB%E8%B4%A8%E6%84%9F%EF%BC%8C%E6%9C%B1%E7%A0%82%E7%BA%A2%E6%A2%85%E8%8A%B1%E7%93%A3%E9%A3%98%E8%90%BD%E8%BD%A8%E8%BF%B9%E5%8F%AF%E8%A7%81%EF%BC%8C%E6%82%AC%E6%B5%AE%E4%B9%A6%E6%B3%95%E5%AD%97%E9%87%87%E7%94%A8%E9%8E%8F%E9%87%91%E7%AB%8B%E4%BD%93%E5%AD%97%E6%A8%A1%EF%BC%8C%E8%BF%9C%E5%B1%B1%E4%BD%BF%E7%94%A8%E6%99%AF%E6%B7%B1%E6%A8%A1%E7%B3%8A%E5%A4%84%E7%90%86%EF%BC%8C%E8%B6%85%E7%B2%BE%E7%BB%86%E6%AF%9B%E5%8F%91%E7%BA%A7%E7%BB%86%E8%8A%82%E6%B8%B2%E6%9F%93%20%282%29.png-M3HN7KKesFvY90qnpKqXC4LgfNvz4M.jpeg",
      articleCount: 12,
    },
    {
      id: "plum-blossom",
      title: "梅花意象",
      description: "梅花在中国文化中的象征意义，从古典诗词到现代艺术，梅花如何成为坚韧与高洁的象征。",
      icon: <Book className="w-5 h-5" />,
      imageUrl:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E7%BA%A2%E6%A2%85%E7%99%BD%E6%A2%85%E4%BA%A4%E9%94%99%E7%9A%84%E7%AB%8B%E4%BD%93%E6%A0%91%E5%86%A0%E4%B8%8B%EF%BC%8C%E5%8F%A4%E7%90%B4%E4%B8%9D%E5%BC%A6%E5%8F%8D%E5%B0%84%E9%87%91%E5%B1%9E%E5%85%89%E6%B3%BD%EF%BC%8C%E7%9F%B3%E6%A1%8C%E7%BA%B9%E7%90%86%E5%8F%AF%E8%A7%81%E5%A2%A8%E6%B8%8D%E6%B8%97%E9%80%8F%E6%95%88%E6%9E%9C%EF%BC%8C_%E4%B8%89%E5%BC%84_%E7%AF%86%E5%AD%97%E5%91%88%E7%8E%B0%E7%83%AB%E9%87%91%E6%B5%AE%E9%9B%95%EF%BC%8C%E8%83%8C%E6%99%AF%E8%96%84%E9%9B%BE%E4%B8%AD%E9%9A%90%E7%8E%B0%E9%9D%92%E7%BB%BF%E5%B1%B1%E6%B0%B4%EF%BC%8CBlender%E6%B8%B2%E6%9F%93Cycles%E5%BC%95%E6%93%8E.png-d7kgitcZ8RobZ2vOvILO3XcDpT1uxJ.jpeg",
      articleCount: 8,
    },
    {
      id: "li-family",
      title: "李氏文化",
      description: "探索李氏家族的历史渊源与文化贡献，了解'木子木每'的深层含义与文化价值。",
      icon: <History className="w-5 h-5" />,
      imageUrl:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%8F%A4%E5%85%B8%E5%BA%AD%E9%99%A2%E4%B8%89%E7%BB%B4%E7%AB%8B%E4%BD%93%E5%9C%BA%E6%99%AF%EF%BC%8C%E7%BA%A2%E7%99%BD%E5%8F%8C%E8%89%B2%E6%A2%85%E8%8A%B1%E6%A0%91%E7%BB%BD%E6%94%BE%E7%AB%8B%E4%BD%93%E6%B5%AE%E9%9B%95%E6%95%88%E6%9E%9C%EF%BC%8C%E7%9F%B3%E6%A1%8C%E5%8F%A4%E7%90%B4%E5%BC%A6%E4%B8%9D%E5%88%86%E6%98%8E%EF%BC%8C%E7%83%AB%E9%87%91_%E6%A2%85%E8%8A%B1%E4%B8%89%E5%BC%84_%E4%B9%A6%E6%B3%95%E6%82%AC%E6%B5%AE%E9%80%8F%E5%87%BA%E5%85%89%E6%99%95%EF%BC%8C%E6%B0%B4%E5%A2%A8%E5%B1%B1%E5%B3%A6%E8%83%8C%E6%99%AF%E6%90%AD%E9%85%8D%E7%B2%92%E5%AD%90%E9%9B%BE%E6%95%88%EF%BC%8COctane%E6%B8%B2%E6%9F%9316K%E8%B6%85%E6%B8%85%20%281%29.png-QpbQM47QG4BSLFii2pnC46NehxOErQ.jpeg",
      articleCount: 15,
    },
  ]

  // 预加载图片的简化版本
  useEffect(() => {
    // 简单预加载第一张图片
    if (categories.length > 0) {
      const img = new Image()
      img.src = categories[0].imageUrl
    }
  }, [categories])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // 实际应用中这里会跳转到搜索结果页面
    console.log("搜索:", searchQuery)
  }

  const handleImageLoad = () => {
    setLoadedImages((prev) => prev + 1)
  }

  return (
    <LayoutWrapper>
      <main className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white relative z-10 pt-20">
        <div className="container mx-auto px-4 py-12">
          <motion.h1
            className="text-3xl md:text-4xl font-bold text-center mb-4 text-pink-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            文化百科
          </motion.h1>

          <motion.p
            className="text-center text-gray-300 max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            探索河洛文明的智慧宝库，了解中华传统文化的精髓
          </motion.p>

          {/* 搜索框 */}
          <motion.div
            className="max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <form onSubmit={handleSearch} className="flex gap-2">
              <Input
                type="text"
                placeholder="搜索文化知识..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-800/50 border-pink-500/30 text-white"
              />
              <Button type="submit" className="bg-pink-500 hover:bg-pink-600">
                <Search className="w-4 h-4" />
              </Button>
            </form>
          </motion.div>

          {/* 分类展示 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              >
                <div className="h-full">
                  <Card className="bg-slate-800/50 border-pink-500/20 overflow-hidden h-full hover:border-pink-500/50 transition-colors">
                    <div className="aspect-video relative overflow-hidden">
                      <LinkHandler href={`/encyclopedia/${category.id}`}>
                        <ProgressiveImage
                          src={category.imageUrl}
                          alt={category.title}
                          width={600}
                          height={400}
                          className="w-full h-full"
                          onLoad={handleImageLoad}
                          priority={index === 0} // 只给第一个图片设置优先级
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-4">
                          <h3 className="text-xl font-bold text-white">{category.title}</h3>
                        </div>
                      </LinkHandler>
                    </div>
                    <CardContent className="p-4">
                      <p className="text-gray-300 text-sm mb-4">{category.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-pink-300">{category.articleCount} 篇文章</span>
                        <LinkHandler
                          href={`/encyclopedia/${category.id}`}
                          className="text-pink-400 hover:text-pink-300 flex items-center text-sm"
                        >
                          浏览全部
                          <ArrowRight className="ml-1 w-4 h-4" />
                        </LinkHandler>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 热门文章 */}
          <motion.div
            className="mt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <h2 className="text-2xl font-bold mb-6 text-pink-300">热门文章</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  title: "河图洛书的数理哲学解析",
                  category: "河图洛书",
                  excerpt: "探索河图洛书中蕴含的数学原理与哲学思想，了解古人如何通过数理模型解读宇宙规律。",
                  slug: "hetu-luoshu/mathematical-philosophy",
                },
                {
                  title: "梅花三弄：古琴名曲背后的故事",
                  category: "梅花意象",
                  excerpt: "梅花三弄作为中国古琴十大名曲之一，其音乐表现与梅花意象的完美结合代表了中国传统审美的高度。",
                  slug: "plum-blossom/three-variations",
                },
                {
                  title: "李氏家族与唐朝文化繁荣",
                  category: "李氏文化",
                  excerpt: "李唐王朝的建立为中国文化发展带来了空前繁荣，探索李氏家族对中国文化的深远影响。",
                  slug: "li-family/tang-dynasty",
                },
              ].map((article, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                >
                  <Card className="bg-slate-800/30 border-pink-500/10 hover:border-pink-500/30 transition-colors">
                    <CardContent className="p-4">
                      <div className="text-xs text-pink-400 mb-2">{article.category}</div>
                      <h3 className="text-lg font-semibold text-white mb-2">{article.title}</h3>
                      <p className="text-gray-300 text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                      <LinkHandler
                        href={`/encyclopedia/${article.slug}`}
                        className="text-pink-400 hover:text-pink-300 flex items-center text-sm"
                      >
                        阅读全文
                        <ArrowRight className="ml-1 w-4 h-4" />
                      </LinkHandler>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </LayoutWrapper>
  )
}
