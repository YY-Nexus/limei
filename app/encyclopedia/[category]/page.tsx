"use client"

import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"

// 定义文章接口
interface Article {
  id: string
  title: string
  excerpt: string
  coverImage: string
  author: string
  publishDate: string
  readTime: string
  slug: string
}

// 分类数据
const categoryData = {
  "hetu-luoshu": {
    title: "河图洛书",
    description: "河图洛书是中国古代的宇宙图式，蕴含着阴阳五行、天地人和的哲学思想，被视为宇宙秩序的象征。",
    coverImage:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3D%E6%B0%B4%E5%A2%A8%E9%A3%8E%E6%A0%BC%E5%BA%AD%E9%99%A2%E5%85%A8%E6%99%AF%EF%BC%8C%E7%99%BD%E6%A2%85%E6%9E%9D%E5%B9%B2%E5%91%88%E7%8E%B0%E9%9B%95%E5%88%BB%E8%B4%A8%E6%84%9F%EF%BC%8C%E6%9C%B1%E7%A0%82%E7%BA%A2%E6%A2%85%E8%8A%B1%E7%93%A3%E9%A3%98%E8%90%BD%E8%BD%A8%E8%BF%B9%E5%8F%AF%E8%A7%81%EF%BC%8C%E6%82%AC%E6%B5%AE%E4%B9%A6%E6%B3%95%E5%AD%97%E9%87%87%E7%94%A8%E9%8E%8F%E9%87%91%E7%AB%8B%E4%BD%93%E5%AD%97%E6%A8%A1%EF%BC%8C%E8%BF%9C%E5%B1%B1%E4%BD%BF%E7%94%A8%E6%99%AF%E6%B7%B1%E6%A8%A1%E7%B3%8A%E5%A4%84%E7%90%86%EF%BC%8C%E8%B6%85%E7%B2%BE%E7%BB%86%E6%AF%9B%E5%8F%91%E7%BA%A7%E7%BB%86%E8%8A%82%E6%B8%B2%E6%9F%93%20%282%29.png-M3HN7KKesFvY90qnpKqXC4LgfNvz4M.jpeg",
  },
  "plum-blossom": {
    title: "梅花意象",
    description: "梅花在中国文化中象征坚韧、高洁的品格，历来为文人墨客所喜爱，是中国传统文化中重要的精神象征。",
    coverImage:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E7%BA%A2%E6%A2%85%E7%99%BD%E6%A2%85%E4%BA%A4%E9%94%99%E7%9A%84%E7%AB%8B%E4%BD%93%E6%A0%91%E5%86%A0%E4%B8%8B%EF%BC%8C%E5%8F%A4%E7%90%B4%E4%B8%9D%E5%BC%A6%E5%8F%8D%E5%B0%84%E9%87%91%E5%B1%9E%E5%85%89%E6%B3%BD%EF%BC%8C%E7%9F%B3%E6%A1%8C%E7%BA%B9%E7%90%86%E5%8F%AF%E8%A7%81%E5%A2%A8%E6%B8%8D%E6%B8%97%E9%80%8F%E6%95%88%E6%9E%9C%EF%BC%8C_%E4%B8%89%E5%BC%84_%E7%AF%86%E5%AD%97%E5%91%88%E7%8E%B0%E7%83%AB%E9%87%91%E6%B5%AE%E9%9B%95%EF%BC%8C%E8%83%8C%E6%99%AF%E8%96%84%E9%9B%BE%E4%B8%AD%E9%9A%90%E7%8E%B0%E9%9D%92%E7%BB%BF%E5%B1%B1%E6%B0%B4%EF%BC%8CBlender%E6%B8%B2%E6%9F%93Cycles%E5%BC%95%E6%93%8E.png-d7kgitcZ8RobZ2vOvILO3XcDpT1uxJ.jpeg",
  },
  "li-family": {
    title: "李氏文化",
    description:
      "李氏家族在中国历史上有着重要地位，从唐朝李氏王朝到各地李氏宗族，对中国政治、文化、艺术等方面都有深远影响。",
    coverImage:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%8F%A4%E5%85%B8%E5%BA%AD%E9%99%A2%E4%B8%89%E7%BB%B4%E7%AB%8B%E4%BD%93%E5%9C%BA%E6%99%AF%EF%BC%8C%E7%BA%A2%E7%99%BD%E5%8F%8C%E8%89%B2%E6%A2%85%E8%8A%B1%E6%A0%91%E7%BB%BD%E6%94%BE%E7%AB%8B%E4%BD%93%E6%B5%AE%E9%9B%95%E6%95%88%E6%9E%9C%EF%BC%8C%E7%9F%B3%E6%A1%8C%E5%8F%A4%E7%90%B4%E5%BC%A6%E4%B8%9D%E5%88%86%E6%98%8E%EF%BC%8C%E7%83%AB%E9%87%91_%E6%A2%85%E8%8A%B1%E4%B8%89%E5%BC%84_%E4%B9%A6%E6%B3%95%E6%82%AC%E6%B5%AE%E9%80%8F%E5%87%BA%E5%85%89%E6%99%95%EF%BC%8C%E6%B0%B4%E5%A2%A8%E5%B1%B1%E5%B3%A6%E8%83%8C%E6%99%AF%E6%90%AD%E9%85%8D%E7%B2%92%E5%AD%90%E9%9B%BE%E6%95%88%EF%BC%8COctane%E6%B8%B2%E6%9F%9316K%E8%B6%85%E6%B8%85%20%281%29.png-QpbQM47QG4BSLFii2pnC46NehxOErQ.jpeg",
  },
}

// 文章数据
const articleData: Record<string, Article[]> = {
  "hetu-luoshu": [
    {
      id: "1",
      title: "河图洛书的数理哲学解析",
      excerpt: "探索河图洛书中蕴含的数学原理与哲学思想，了解古人如何通过数理模型解读宇宙规律。",
      coverImage:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3D%E6%B0%B4%E5%A2%A8%E9%A3%8E%E6%A0%BC%E5%BA%AD%E9%99%A2%E5%85%A8%E6%99%AF%EF%BC%8C%E7%99%BD%E6%A2%85%E6%9E%9D%E5%B9%B2%E5%91%88%E7%8E%B0%E9%9B%95%E5%88%BB%E8%B4%A8%E6%84%9F%EF%BC%8C%E6%9C%B1%E7%A0%82%E7%BA%A2%E6%A2%85%E8%8A%B1%E7%93%A3%E9%A3%98%E8%90%BD%E8%BD%A8%E8%BF%B9%E5%8F%AF%E8%A7%81%EF%BC%8C%E6%82%AC%E6%B5%AE%E4%B9%A6%E6%B3%95%E5%AD%97%E9%87%87%E7%94%A8%E9%8E%8F%E9%87%91%E7%AB%8B%E4%BD%93%E5%AD%97%E6%A8%A1%EF%BC%8C%E8%BF%9C%E5%B1%B1%E4%BD%BF%E7%94%A8%E6%99%AF%E6%B7%B1%E6%A8%A1%E7%B3%8A%E5%A4%84%E7%90%86%EF%BC%8C%E8%B6%85%E7%B2%BE%E7%BB%86%E6%AF%9B%E5%8F%91%E7%BA%A7%E7%BB%86%E8%8A%82%E6%B8%B2%E6%9F%93%20%282%29.png-M3HN7KKesFvY90qnpKqXC4LgfNvz4M.jpeg",
      author: "王学者",
      publishDate: "2025-04-05",
      readTime: "10分钟",
      slug: "mathematical-philosophy",
    },
    {
      id: "2",
      title: "河图洛书与易经的关系",
      excerpt: "河图洛书作为易学的重要组成部分，与《周易》有着密切的联系。本文探讨二者的内在联系与相互影响。",
      coverImage:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3D%E6%B0%B4%E5%A2%A8%E9%A3%8E%E6%A0%BC%E5%BA%AD%E9%99%A2%E5%85%A8%E6%99%AF%EF%BC%8C%E7%99%BD%E6%A2%85%E6%9E%9D%E5%B9%B2%E5%91%88%E7%8E%B0%E9%9B%95%E5%88%BB%E8%B4%A8%E6%84%9F%EF%BC%8C%E6%9C%B1%E7%A0%82%E7%BA%A2%E6%A2%85%E8%8A%B1%E7%93%A3%E9%A3%98%E8%90%BD%E8%BD%A8%E8%BF%B9%E5%8F%AF%E8%A7%81%EF%BC%8C%E6%82%AC%E6%B5%AE%E4%B9%A6%E6%B3%95%E5%AD%97%E9%87%87%E7%94%A8%E9%8E%8F%E9%87%91%E7%AB%8B%E4%BD%93%E5%AD%97%E6%A8%A1%EF%BC%8C%E8%BF%9C%E5%B1%B1%E4%BD%BF%E7%94%A8%E6%99%AF%E6%B7%B1%E6%A8%A1%E7%B3%8A%E5%A4%84%E7%90%86%EF%BC%8C%E8%B6%85%E7%B2%BE%E7%BB%86%E6%AF%9B%E5%8F%91%E7%BA%A7%E7%BB%86%E8%8A%82%E6%B8%B2%E6%9F%93%20%282%29.png-M3HN7KKesFvY90qnpKqXC4LgfNvz4M.jpeg",
      author: "李易学",
      publishDate: "2025-03-21",
      readTime: "15分钟",
      slug: "yijing-connection",
    },
    {
      id: "3",
      title: "河图洛书在现代设计中的应用",
      excerpt: "古老的河图洛书如何影响现代设计理念？本文探讨其在建筑、平面设计等领域的现代应用。",
      coverImage:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3D%E6%B0%B4%E5%A2%A8%E9%A3%8E%E6%A0%BC%E5%BA%AD%E9%99%A2%E5%85%A8%E6%99%AF%EF%BC%8C%E7%99%BD%E6%A2%85%E6%9E%9D%E5%B9%B2%E5%91%88%E7%8E%B0%E9%9B%95%E5%88%BB%E8%B4%A8%E6%84%9F%EF%BC%8C%E6%9C%B1%E7%A0%82%E7%BA%A2%E6%A2%85%E8%8A%B1%E7%93%A3%E9%A3%98%E8%90%BD%E8%BD%A8%E8%BF%B9%E5%8F%AF%E8%A7%81%EF%BC%8C%E6%82%AC%E6%B5%AE%E4%B9%A6%E6%B3%95%E5%AD%97%E9%87%87%E7%94%A8%E9%8E%8F%E9%87%91%E7%AB%8B%E4%BD%93%E5%AD%97%E6%A8%A1%EF%BC%8C%E8%BF%9C%E5%B1%B1%E4%BD%BF%E7%94%A8%E6%99%AF%E6%B7%B1%E6%A8%A1%E7%B3%8A%E5%A4%84%E7%90%86%EF%BC%8C%E8%B6%85%E7%B2%BE%E7%BB%86%E6%AF%9B%E5%8F%91%E7%BA%A7%E7%BB%86%E8%8A%82%E6%B8%B2%E6%9F%93%20%282%29.png-M3HN7KKesFvY90qnpKqXC4LgfNvz4M.jpeg",
      author: "张设计",
      publishDate: "2025-02-15",
      readTime: "8分钟",
      slug: "modern-design-applications",
    },
  ],
  "plum-blossom": [
    {
      id: "1",
      title: "梅花在中国文学中的象征意义",
      excerpt: "从《梅花三弄》到现代诗词，梅花如何成为中国文学中坚韧不拔、高洁品格的象征？",
      coverImage:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E7%BA%A2%E6%A2%85%E7%99%BD%E6%A2%85%E4%BA%A4%E9%94%99%E7%9A%84%E7%AB%8B%E4%BD%93%E6%A0%91%E5%86%A0%E4%B8%8B%EF%BC%8C%E5%8F%A4%E7%90%B4%E4%B8%9D%E5%BC%A6%E5%8F%8D%E5%B0%84%E9%87%91%E5%B1%9E%E5%85%89%E6%B3%BD%EF%BC%8C%E7%9F%B3%E6%A1%8C%E7%BA%B9%E7%90%86%E5%8F%AF%E8%A7%81%E5%A2%A8%E6%B8%8D%E6%B8%97%E9%80%8F%E6%95%88%E6%9E%9C%EF%BC%8C_%E4%B8%89%E5%BC%84_%E7%AF%86%E5%AD%97%E5%91%88%E7%8E%B0%E7%83%AB%E9%87%91%E6%B5%AE%E9%9B%95%EF%BC%8C%E8%83%8C%E6%99%AF%E8%96%84%E9%9B%BE%E4%B8%AD%E9%9A%90%E7%8E%B0%E9%9D%92%E7%BB%BF%E5%B1%B1%E6%B0%B4%EF%BC%8CBlender%E6%B8%B2%E6%9F%93Cycles%E5%BC%95%E6%93%8E.png-d7kgitcZ8RobZ2vOvILO3XcDpT1uxJ.jpeg",
      author: "陈文学",
      publishDate: "2025-01-10",
      readTime: "12分钟",
      slug: "literary-symbolism",
    },
    {
      id: "2",
      title: "梅花在中国绘画艺术中的表现",
      excerpt: "从宋代到现代，梅花如何在中国绘画中被表现？不同时期画家对梅花的不同诠释。",
      coverImage:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E7%BA%A2%E6%A2%85%E7%99%BD%E6%A2%85%E4%BA%A4%E9%94%99%E7%9A%84%E7%AB%8B%E4%BD%93%E6%A0%91%E5%86%A0%E4%B8%8B%EF%BC%8C%E5%8F%A4%E7%90%B4%E4%B8%9D%E5%BC%A6%E5%8F%8D%E5%B0%84%E9%87%91%E5%B1%9E%E5%85%89%E6%B3%BD%EF%BC%8C%E7%9F%B3%E6%A1%8C%E7%BA%B9%E7%90%86%E5%8F%AF%E8%A7%81%E5%A2%A8%E6%B8%8D%E6%B8%97%E9%80%8F%E6%95%88%E6%9E%9C%EF%BC%8C_%E4%B8%89%E5%BC%84_%E7%AF%86%E5%AD%97%E5%91%88%E7%8E%B0%E7%83%AB%E9%87%91%E6%B5%AE%E9%9B%95%EF%BC%8C%E8%83%8C%E6%99%AF%E8%96%84%E9%9B%BE%E4%B8%AD%E9%9A%90%E7%8E%B0%E9%9D%92%E7%BB%BF%E5%B1%B1%E6%B0%B4%EF%BC%8CBlender%E6%B8%B2%E6%9F%93Cycles%E5%BC%95%E6%93%8E.png-d7kgitcZ8RobZ2vOvILO3XcDpT1uxJ.jpeg",
      author: "吴画家",
      publishDate: "2024-12-05",
      readTime: "10分钟",
      slug: "painting-expressions",
    },
  ],
  "li-family": [
    {
      id: "1",
      title: "李氏家族与唐朝的兴衰",
      excerpt: "李渊建立唐朝后，李氏家族如何影响了这个中国历史上最辉煌王朝的发展与衰落？",
      coverImage:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%8F%A4%E5%85%B8%E5%BA%AD%E9%99%A2%E4%B8%89%E7%BB%B4%E7%AB%8B%E4%BD%93%E5%9C%BA%E6%99%AF%EF%BC%8C%E7%BA%A2%E7%99%BD%E5%8F%8C%E8%89%B2%E6%A2%85%E8%8A%B1%E6%A0%91%E7%BB%BD%E6%94%BE%E7%AB%8B%E4%BD%93%E6%B5%AE%E9%9B%95%E6%95%88%E6%9E%9C%EF%BC%8C%E7%9F%B3%E6%A1%8C%E5%8F%A4%E7%90%B4%E5%BC%A6%E4%B8%9D%E5%88%86%E6%98%8E%EF%BC%8C%E7%83%AB%E9%87%91_%E6%A2%85%E8%8A%B1%E4%B8%89%E5%BC%84_%E4%B9%A6%E6%B3%95%E6%82%AC%E6%B5%AE%E9%80%8F%E5%87%BA%E5%85%89%E6%99%95%EF%BC%8C%E6%B0%B4%E5%A2%A8%E5%B1%B1%E5%B3%A6%E8%83%8C%E6%99%AF%E6%90%AD%E9%85%8D%E7%B2%92%E5%AD%90%E9%9B%BE%E6%95%88%EF%BC%8COctane%E6%B8%B2%E6%9F%9316K%E8%B6%85%E6%B8%85%20%281%29.png-QpbQM47QG4BSLFii2pnC46NehxOErQ.jpeg",
      author: "赵历史",
      publishDate: "2025-05-01",
      readTime: "20分钟",
      slug: "tang-dynasty-rise-fall",
    },
    {
      id: "2",
      title: "李氏宗族在中国各地的分布与影响",
      excerpt: "作为中国最大姓氏之一，李氏宗族如何在全国各地扎根发展，形成独特的地方文化特色？",
      coverImage:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%8F%A4%E5%85%B8%E5%BA%AD%E9%99%A2%E4%B8%89%E7%BB%B4%E7%AB%8B%E4%BD%93%E5%9C%BA%E6%99%AF%EF%BC%8C%E7%BA%A2%E7%99%BD%E5%8F%8C%E8%89%B2%E6%A2%85%E8%8A%B1%E6%A0%91%E7%BB%BD%E6%94%BE%E7%AB%8B%E4%BD%93%E6%B5%AE%E9%9B%95%E6%95%88%E6%9E%9C%EF%BC%8C%E7%9F%B3%E6%A1%8C%E5%8F%A4%E7%90%B4%E5%BC%A6%E4%B8%9D%E5%88%86%E6%98%8E%EF%BC%8C%E7%83%AB%E9%87%91_%E6%A2%85%E8%8A%B1%E4%B8%89%E5%BC%84_%E4%B9%A6%E6%B3%95%E6%82%AC%E6%B5%AE%E9%80%8F%E5%87%BA%E5%85%89%E6%99%95%EF%BC%8C%E6%B0%B4%E5%A2%A8%E5%B1%B1%E5%B3%A6%E8%83%8C%E6%99%AF%E6%90%AD%E9%85%8D%E7%B2%92%E5%AD%90%E9%9B%BE%E6%95%88%EF%BC%8COctane%E6%B8%B2%E6%9F%9316K%E8%B6%85%E6%B8%85%20%281%29.png-QpbQM47QG4BSLFii2pnC46NehxOErQ.jpeg",
      author: "孙人类学",
      publishDate: "2024-11-20",
      readTime: "15分钟",
      slug: "clan-distribution-influence",
    },
  ],
}

export default function CategoryPage() {
  const params = useParams()
  const category = params.category as string
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // 模拟加载
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-gray-200 border-t-red-600 rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!categoryData[category]) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h1 className="text-3xl font-bold mb-4">分类不存在</h1>
        <p className="mb-6">抱歉，您请求的分类不存在。</p>
        <Link href="/encyclopedia" className="text-red-600 hover:underline">
          返回百科首页
        </Link>
      </div>
    )
  }

  const currentCategory = categoryData[category]
  const articles = articleData[category] || []

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 分类头部 */}
      <div className="relative h-80 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={currentCategory.coverImage || "/placeholder.svg"}
            alt={currentCategory.title}
            fill
            style={{ objectFit: "cover" }}
            priority
          />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        <div className="relative h-full flex flex-col justify-end p-8">
          <h1 className="text-4xl font-bold text-white mb-2">{currentCategory.title}</h1>
          <p className="text-white text-lg max-w-3xl">{currentCategory.description}</p>
        </div>
      </div>

      {/* 文章列表 */}
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="relative h-48">
                <Image
                  src={article.coverImage || "/placeholder.svg"}
                  alt={article.title}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold mb-2 text-gray-900">{article.title}</h2>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <span className="mr-4">{article.author}</span>
                  <span className="mr-4">{article.publishDate}</span>
                  <span>{article.readTime}</span>
                </div>
                <Link
                  href={`/encyclopedia/${category}/${article.slug}`}
                  className="inline-block px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                >
                  阅读全文
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 返回按钮 */}
      <div className="container mx-auto px-4 pb-12">
        <Link href="/encyclopedia" className="inline-flex items-center text-red-600 hover:text-red-800">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
          返回百科首页
        </Link>
      </div>
    </div>
  )
}
