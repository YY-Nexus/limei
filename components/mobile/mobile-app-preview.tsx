"use client"

import { useState } from "react"
import {
  Home,
  Book,
  MessageSquare,
  ShoppingBag,
  User,
  Search,
  Bell,
  Menu,
  Heart,
  PlusCircle,
  Crown,
  Settings,
  ChevronRight,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface MobileAppPreviewProps {
  orientation: "portrait" | "landscape"
}

export function MobileAppPreview({ orientation }: MobileAppPreviewProps) {
  const [activeScreen, setActiveScreen] = useState<"home" | "encyclopedia" | "community" | "shop" | "profile">("home")
  const [notificationCount, setNotificationCount] = useState(3)

  const handleNavigation = (screen: typeof activeScreen) => {
    setActiveScreen(screen)
  }

  return (
    <div
      className={`relative ${
        orientation === "portrait"
          ? "w-[320px] h-[640px] max-w-full max-h-[80vh]"
          : "w-[640px] h-[320px] max-w-full max-h-[80vh]"
      } bg-slate-900 rounded-[32px] overflow-hidden border-8 border-slate-700 shadow-xl`}
    >
      {/* 状态栏 */}
      <div className="bg-slate-950 h-6 flex items-center justify-between px-4 text-xs text-gray-300">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <span>4G</span>
          <span>100%</span>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="h-[calc(100%-6rem)] overflow-y-auto bg-slate-900">
        {activeScreen === "home" && <HomeScreen />}
        {activeScreen === "encyclopedia" && <EncyclopediaScreen />}
        {activeScreen === "community" && <CommunityScreen />}
        {activeScreen === "shop" && <ShopScreen />}
        {activeScreen === "profile" && <ProfileScreen />}
      </div>

      {/* 底部导航栏 */}
      <div className="h-12 bg-slate-950 flex items-center justify-around px-2">
        <button
          className={`flex flex-col items-center justify-center w-16 h-full ${
            activeScreen === "home" ? "text-pink-400" : "text-gray-400"
          }`}
          onClick={() => handleNavigation("home")}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">首页</span>
        </button>
        <button
          className={`flex flex-col items-center justify-center w-16 h-full ${
            activeScreen === "encyclopedia" ? "text-pink-400" : "text-gray-400"
          }`}
          onClick={() => handleNavigation("encyclopedia")}
        >
          <Book className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">百科</span>
        </button>
        <button
          className={`flex flex-col items-center justify-center w-16 h-full ${
            activeScreen === "community" ? "text-pink-400" : "text-gray-400"
          }`}
          onClick={() => handleNavigation("community")}
        >
          <MessageSquare className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">社区</span>
        </button>
        <button
          className={`flex flex-col items-center justify-center w-16 h-full ${
            activeScreen === "shop" ? "text-pink-400" : "text-gray-400"
          }`}
          onClick={() => handleNavigation("shop")}
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">商城</span>
        </button>
        <button
          className={`flex flex-col items-center justify-center w-16 h-full ${
            activeScreen === "profile" ? "text-pink-400" : "text-gray-400"
          }`}
          onClick={() => handleNavigation("profile")}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">我的</span>
        </button>
      </div>
    </div>
  )
}

// 首页屏幕
function HomeScreen() {
  return (
    <div className="p-4 space-y-4">
      {/* 顶部栏 */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center mr-2">
            <span className="text-white font-bold">李</span>
          </div>
          <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-pink-500">
            河洛智联
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800">
            <Search className="w-4 h-4 text-gray-300" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800 relative">
            <Bell className="w-4 h-4 text-gray-300" />
            <span className="absolute top-0 right-0 w-3 h-3 bg-pink-500 rounded-full text-[8px] flex items-center justify-center text-white">
              3
            </span>
          </button>
        </div>
      </div>

      {/* 轮播图 */}
      <div className="relative aspect-[2/1] rounded-lg overflow-hidden">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3D%E6%B0%B4%E5%A2%A8%E9%A3%8E%E6%A0%BC%E5%BA%AD%E9%99%A2%E5%85%A8%E6%99%AF%EF%BC%8C%E7%99%BD%E6%A2%85%E6%9E%9D%E5%B9%B2%E5%91%88%E7%8E%B0%E9%9B%95%E5%88%BB%E8%B4%A8%E6%84%9F%EF%BC%8C%E6%9C%B1%E7%A0%82%E7%BA%A2%E6%A2%85%E8%8A%B1%E7%93%A3%E9%A3%98%E8%90%BD%E8%BD%A8%E8%BF%B9%E5%8F%AF%E8%A7%81%EF%BC%8C%E6%82%AC%E6%B5%AE%E4%B9%A6%E6%B3%95%E5%AD%97%E9%87%87%E7%94%A8%E9%8E%8F%E9%87%91%E7%AB%8B%E4%BD%93%E5%AD%97%E6%A8%A1%EF%BC%8C%E8%BF%9C%E5%B1%B1%E4%BD%BF%E7%94%A8%E6%99%AF%E6%B7%B1%E6%A8%A1%E7%B3%8A%E5%A4%84%E7%90%86%EF%BC%8C%E8%B6%85%E7%B2%BE%E7%BB%86%E6%AF%9B%E5%8F%91%E7%BA%A7%E7%BB%86%E8%8A%82%E6%B8%B2%E6%9F%93%20%282%29.png-M3HN7KKesFvY90qnpKqXC4LgfNvz4M.jpeg"
          alt="河洛文化"
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
          <h3 className="text-white font-bold text-sm">探索河洛文化的智慧宝库</h3>
        </div>
        <div className="absolute bottom-2 right-2 flex gap-1">
          <span className="w-2 h-2 rounded-full bg-white"></span>
          <span className="w-2 h-2 rounded-full bg-white/50"></span>
          <span className="w-2 h-2 rounded-full bg-white/50"></span>
        </div>
      </div>

      {/* 快捷入口 */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { icon: <Book className="w-5 h-5" />, label: "文化百科" },
          { icon: <MessageSquare className="w-5 h-5" />, label: "社区" },
          { icon: <ShoppingBag className="w-5 h-5" />, label: "商城" },
          { icon: <User className="w-5 h-5" />, label: "个人中心" },
        ].map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-1">
              <div className="text-pink-400">{item.icon}</div>
            </div>
            <span className="text-xs text-gray-300">{item.label}</span>
          </div>
        ))}
      </div>

      {/* 推荐内容 */}
      <div>
        <h3 className="text-white font-bold mb-2">推荐内容</h3>
        <div className="space-y-3">
          {[
            {
              title: "河图洛书的数理哲学解析",
              image:
                "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3D%E6%B0%B4%E5%A2%A8%E9%A3%8E%E6%A0%BC%E5%BA%AD%E9%99%A2%E5%85%A8%E6%99%AF%EF%BC%8C%E7%99%BD%E6%A2%85%E6%9E%9D%E5%B9%B2%E5%91%88%E7%8E%B0%E9%9B%95%E5%88%BB%E8%B4%A8%E6%84%9F%EF%BC%8C%E6%9C%B1%E7%A0%82%E7%BA%A2%E6%A2%85%E8%8A%B1%E7%93%A3%E9%A3%98%E8%90%BD%E8%BD%A8%E8%BF%B9%E5%8F%AF%E8%A7%81%EF%BC%8C%E6%82%AC%E6%B5%AE%E4%B9%A6%E6%B3%95%E5%AD%97%E9%87%87%E7%94%A8%E9%8E%8F%E9%87%91%E7%AB%8B%E4%BD%93%E5%AD%97%E6%A8%A1%EF%BC%8C%E8%BF%9C%E5%B1%B1%E4%BD%BF%E7%94%A8%E6%99%AF%E6%B7%B1%E6%A8%A1%E7%B3%8A%E5%A4%84%E7%90%86%EF%BC%8C%E8%B6%85%E7%B2%BE%E7%BB%86%E6%AF%9B%E5%8F%91%E7%BA%A7%E7%BB%86%E8%8A%82%E6%B8%B2%E6%9F%93%20%282%29.png-M3HN7KKesFvY90qnpKqXC4LgfNvz4M.jpeg",
              category: "河图洛书",
            },
            {
              title: "梅花三弄：古琴名曲背后的故事",
              image:
                "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E7%BA%A2%E6%A2%85%E7%99%BD%E6%A2%85%E4%BA%A4%E9%94%99%E7%9A%84%E7%AB%8B%E4%BD%93%E6%A0%91%E5%86%A0%E4%B8%8B%EF%BC%8C%E5%8F%A4%E7%90%B4%E4%B8%9D%E5%BC%A6%E5%8F%8D%E5%B0%84%E9%87%91%E5%B1%9E%E5%85%89%E6%B3%BD%EF%BC%8C%E7%9F%B3%E6%A1%8C%E7%BA%B9%E7%90%86%E5%8F%AF%E8%A7%81%E5%A2%A8%E6%B8%8D%E6%B8%97%E9%80%8F%E6%95%88%E6%9E%9C%EF%BC%8C_%E4%B8%89%E5%BC%84_%E7%AF%86%E5%AD%97%E5%91%88%E7%8E%B0%E7%83%AB%E9%87%91%E6%B5%AE%E9%9B%95%EF%BC%8C%E8%83%8C%E6%99%AF%E8%96%84%E9%9B%BE%E4%B8%AD%E9%9A%90%E7%8E%B0%E9%9D%92%E7%BB%BF%E5%B1%B1%E6%B0%B4%EF%BC%8CBlender%E6%B8%B2%E6%9F%93Cycles%E5%BC%95%E6%93%8E.png-d7kgitcZ8RobZ2vOvILO3XcDpT1uxJ.jpeg",
              category: "梅花意象",
            },
            {
              title: "李氏家族与唐朝文化繁荣",
              image:
                "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%8F%A4%E5%85%B8%E5%BA%AD%E9%99%A2%E4%B8%89%E7%BB%B4%E7%AB%8B%E4%BD%93%E5%9C%BA%E6%99%AF%EF%BC%8C%E7%BA%A2%E7%99%BD%E5%8F%8C%E8%89%B2%E6%A2%85%E8%8A%B1%E6%A0%91%E7%BB%BD%E6%94%BE%E7%AB%8B%E4%BD%93%E6%B5%AE%E9%9B%95%E6%95%88%E6%9E%9C%EF%BC%8C%E7%9F%B3%E6%A1%8C%E5%8F%A4%E7%90%B4%E5%BC%A6%E4%B8%9D%E5%88%86%E6%98%8E%EF%BC%8C%E7%83%AB%E9%87%91_%E6%A2%85%E8%8A%B1%E4%B8%89%E5%BC%84_%E4%B9%A6%E6%B3%95%E6%82%AC%E6%B5%AE%E9%80%8F%E5%87%BA%E5%85%89%E6%99%95%EF%BC%8C%E6%B0%B4%E5%A2%A8%E5%B1%B1%E5%B3%A6%E8%83%8C%E6%99%AF%E6%90%AD%E9%85%8D%E7%B2%92%E5%AD%90%E9%9B%BE%E6%95%88%EF%BC%8COctane%E6%B8%B2%E6%9F%9316K%E8%B6%85%E6%B8%85%20%281%29.png-QpbQM47QG4BSLFii2pnC46NehxOErQ.jpeg",
              category: "李氏文化",
            },
          ].map((item, index) => (
            <div key={index} className="flex gap-3">
              <div className="w-20 h-20 rounded-md overflow-hidden shrink-0">
                <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h4 className="text-white text-sm font-medium line-clamp-2">{item.title}</h4>
                <div className="flex items-center justify-between mt-2">
                  <Badge variant="outline" className="text-[10px] h-4 bg-slate-800/50">
                    {item.category}
                  </Badge>
                  <span className="text-[10px] text-gray-400">5分钟前</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// 百科屏幕
function EncyclopediaScreen() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">文化百科</h2>
        <button className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800">
          <Search className="w-4 h-4 text-gray-300" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          {
            title: "河图洛书",
            image:
              "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3D%E6%B0%B4%E5%A2%A8%E9%A3%8E%E6%A0%BC%E5%BA%AD%E9%99%A2%E5%85%A8%E6%99%AF%EF%BC%8C%E7%99%BD%E6%A2%85%E6%9E%9D%E5%B9%B2%E5%91%88%E7%8E%B0%E9%9B%95%E5%88%BB%E8%B4%A8%E6%84%9F%EF%BC%8C%E6%9C%B1%E7%A0%82%E7%BA%A2%E6%A2%85%E8%8A%B1%E7%93%A3%E9%A3%98%E8%90%BD%E8%BD%A8%E8%BF%B9%E5%8F%AF%E8%A7%81%EF%BC%8C%E6%82%AC%E6%B5%AE%E4%B9%A6%E6%B3%95%E5%AD%97%E9%87%87%E7%94%A8%E9%8E%8F%E9%87%91%E7%AB%8B%E4%BD%93%E5%AD%97%E6%A8%A1%EF%BC%8C%E8%BF%9C%E5%B1%B1%E4%BD%BF%E7%94%A8%E6%99%AF%E6%B7%B1%E6%A8%A1%E7%B3%8A%E5%A4%84%E7%90%86%EF%BC%8C%E8%B6%85%E7%B2%BE%E7%BB%86%E6%AF%9B%E5%8F%91%E7%BA%A7%E7%BB%86%E8%8A%82%E6%B8%B2%E6%9F%93%20%282%29.png-M3HN7KKesFvY90qnpKqXC4LgfNvz4M.jpeg",
            count: 12,
          },
          {
            title: "梅花意象",
            image:
              "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E7%BA%A2%E6%A2%85%E7%99%BD%E6%A2%85%E4%BA%A4%E9%94%99%E7%9A%84%E7%AB%8B%E4%BD%93%E6%A0%91%E5%86%A0%E4%B8%8B%EF%BC%8C%E5%8F%A4%E7%90%B4%E4%B8%9D%E5%BC%A6%E5%8F%8D%E5%B0%84%E9%87%91%E5%B1%9E%E5%85%89%E6%B3%BD%EF%BC%8C%E7%9F%B3%E6%A1%8C%E7%BA%B9%E7%90%86%E5%8F%AF%E8%A7%81%E5%A2%A8%E6%B8%8D%E6%B8%97%E9%80%8F%E6%95%88%E6%9E%9C%EF%BC%8C_%E4%B8%89%E5%BC%84_%E7%AF%86%E5%AD%97%E5%91%88%E7%8E%B0%E7%83%AB%E9%87%91%E6%B5%AE%E9%9B%95%EF%BC%8C%E8%83%8C%E6%99%AF%E8%96%84%E9%9B%BE%E4%B8%AD%E9%9A%90%E7%8E%B0%E9%9D%92%E7%BB%BF%E5%B1%B1%E6%B0%B4%EF%BC%8CBlender%E6%B8%B2%E6%9F%93Cycles%E5%BC%95%E6%93%8E.png-d7kgitcZ8RobZ2vOvILO3XcDpT1uxJ.jpeg",
            count: 8,
          },
          {
            title: "李氏文化",
            image:
              "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%8F%A4%E5%85%B8%E5%BA%AD%E9%99%A2%E4%B8%89%E7%BB%B4%E7%AB%8B%E4%BD%93%E5%9C%BA%E6%99%AF%EF%BC%8C%E7%BA%A2%E7%99%BD%E5%8F%8C%E8%89%B2%E6%A2%85%E8%8A%B1%E6%A0%91%E7%BB%BD%E6%94%BE%E7%AB%8B%E4%BD%93%E6%B5%AE%E9%9B%95%E6%95%88%E6%9E%9C%EF%BC%8C%E7%9F%B3%E6%A1%8C%E5%8F%A4%E7%90%B4%E5%BC%A6%E4%B8%9D%E5%88%86%E6%98%8E%EF%BC%8C%E7%83%AB%E9%87%91_%E6%A2%85%E8%8A%B1%E4%B8%89%E5%BC%84_%E4%B9%A6%E6%B3%95%E6%82%AC%E6%B5%AE%E9%80%8F%E5%87%BA%E5%85%89%E6%99%95%EF%BC%8C%E6%B0%B4%E5%A2%A8%E5%B1%B1%E5%B3%A6%E8%83%8C%E6%99%AF%E6%90%AD%E9%85%8D%E7%B2%92%E5%AD%90%E9%9B%BE%E6%95%88%EF%BC%8COctane%E6%B8%B2%E6%9F%9316K%E8%B6%85%E6%B8%85%20%281%29.png-QpbQM47QG4BSLFii2pnC46NehxOErQ.jpeg",
            count: 15,
          },
          {
            title: "跨文化比较",
            image:
              "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/360%E5%BA%A6%E7%8E%AF%E7%BB%95%E5%BC%8F3D%E5%BA%AD%E9%99%A2%E5%9C%BA%E6%99%AF%EF%BC%8C%E6%A2%85%E8%8A%B1%E6%A0%91%E5%86%A0%E5%BD%A2%E6%88%90%E7%90%83%E5%BD%A2%E7%BB%BD%E6%94%BE%E7%BB%93%E6%9E%84%EF%BC%8C%E4%B9%A6%E6%B3%95%E6%96%87%E5%AD%97%E7%8E%AF%E7%BB%95%E6%A0%91%E5%B9%B2%E8%9E%BA%E6%97%8B%E4%B8%8A%E5%8D%87%EF%BC%8C%E5%8F%A4%E7%90%B4%E9%9D%A2%E6%9D%BF%E5%B1%55%B8%E7%8E%B0%E6%9C%A8%E7%BA%B9%E7%BB%86%E8%8A%82%EF%BC%8C%E6%B0%B4%E5%A2%A8%E8%83%8C%E6%99%AF%E5%B1%82%E5%8F%A0%E4%B8%83%E9%87%8D%E5%B1%B1%E5%B3%A6%EF%BC%8CRedshift%E6%B8%B2%E6%9F%9316K%E7%94%B5%E5%BD%B1%E7%BA%A7%E7%94%BB%E8%B4%A8.png-g5ww32pLxVRO1WaSq3eGDyILLGQc5c.jpeg",
            count: 6,
          },
        ].map((category, index) => (
          <div key={index} className="relative rounded-lg overflow-hidden aspect-square">
            <img
              src={category.image || "/placeholder.svg"}
              alt={category.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-3">
              <h3 className="text-white font-bold text-sm">{category.title}</h3>
              <p className="text-gray-300 text-xs">{category.count}篇文章</p>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-white font-bold mb-2">热门文章</h3>
        <div className="space-y-3">
          {[
            {
              title: "河图洛书的数理哲学解析",
              category: "河图洛书",
              views: 1245,
            },
            {
              title: "梅花三弄：古琴名曲背后的故事",
              category: "梅花意象",
              views: 986,
            },
            {
              title: "李氏家族与唐朝文化繁荣",
              category: "李氏文化",
              views: 876,
            },
          ].map((article, index) => (
            <div key={index} className="bg-slate-800/50 rounded-lg p-3">
              <h4 className="text-white text-sm font-medium">{article.title}</h4>
              <div className="flex items-center justify-between mt-2">
                <Badge variant="outline" className="text-[10px] h-4 bg-slate-700/50">
                  {article.category}
                </Badge>
                <span className="text-[10px] text-gray-400">{article.views}次阅读</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// 社区屏幕
function CommunityScreen() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">社区</h2>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800">
            <Search className="w-4 h-4 text-gray-300" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800">
            <Menu className="w-4 h-4 text-gray-300" />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {[
          {
            author: "文化爱好者",
            avatar: "/diverse-avatars.png",
            title: "河图洛书的现代解读与应用",
            content: "河图洛书作为中国古代的宇宙模型，其数理结构与现代数学有着惊人的相似之处...",
            likes: 42,
            comments: 15,
            time: "2小时前",
          },
          {
            author: "李艺术",
            avatar: "/diverse-group-avatars.png",
            title: "梅花意象在当代艺术中的表现",
            content: "梅花作为中国传统文化中的重要意象，象征着坚韧不拔、清雅高洁的品格...",
            likes: 38,
            comments: 23,
            time: "4小时前",
          },
          {
            author: "张历史",
            avatar: "/diverse-group-avatars.png",
            title: "李氏家族文化的传承与创新",
            content: "作为中国历史上的重要姓氏之一，李氏家族对中国文化的贡献不可忽视...",
            likes: 27,
            comments: 12,
            time: "昨天",
          },
        ].map((post, index) => (
          <div key={index} className="bg-slate-800/50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Avatar className="w-6 h-6">
                <AvatarImage src={post.avatar || "/placeholder.svg"} alt={post.author} />
                <AvatarFallback>{post.author[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="text-white text-xs font-medium">{post.author}</div>
                <div className="text-gray-400 text-[10px]">{post.time}</div>
              </div>
            </div>
            <h4 className="text-white text-sm font-medium mb-1">{post.title}</h4>
            <p className="text-gray-300 text-xs line-clamp-2 mb-2">{post.content}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Heart className="w-3 h-3 text-pink-400" />
                  <span className="text-[10px] text-gray-400">{post.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageSquare className="w-3 h-3 text-gray-400" />
                  <span className="text-[10px] text-gray-400">{post.comments}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-12 h-12 rounded-full bg-pink-500 fixed bottom-16 right-4 flex items-center justify-center shadow-lg">
        <PlusCircle className="w-6 h-6 text-white" />
      </button>
    </div>
  )
}

// 商城屏幕
function ShopScreen() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">文化商城</h2>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800">
            <Search className="w-4 h-4 text-gray-300" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800 relative">
            <ShoppingBag className="w-4 h-4 text-gray-300" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-pink-500 rounded-full text-[8px] flex items-center justify-center text-white">
              2
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          {
            name: "河图洛书丝巾",
            price: 299,
            originalPrice: 399,
            image: "/flowing-silk-scarf.png",
            isNew: true,
          },
          {
            name: "梅花意象茶具套装",
            price: 688,
            image: "/placeholder.svg?key=r1fx1",
            isBestseller: true,
          },
          {
            name: "李氏家族文化书签",
            price: 58,
            originalPrice: 68,
            image: "/placeholder.svg?key=13ymj",
          },
          {
            name: "河洛文化挂画",
            price: 1280,
            image: "/abstract-geometric-wall-art.png",
            isNew: true,
            isBestseller: true,
          },
        ].map((product, index) => (
          <div key={index} className="bg-slate-800/50 rounded-lg overflow-hidden">
            <div className="aspect-square relative">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.isNew && (
                <span className="absolute top-1 right-1 bg-blue-500 text-white text-[8px] px-1 rounded">新品</span>
              )}
              {product.isBestseller && (
                <span className="absolute top-1 left-1 bg-amber-500 text-white text-[8px] px-1 rounded">畅销</span>
              )}
            </div>
            <div className="p-2">
              <h4 className="text-white text-xs font-medium line-clamp-1">{product.name}</h4>
              <div className="flex items-center justify-between mt-1">
                <div>
                  <div className="text-pink-400 text-xs font-bold">¥{product.price}</div>
                  {product.originalPrice && (
                    <div className="text-gray-400 text-[8px] line-through">¥{product.originalPrice}</div>
                  )}
                </div>
                <button className="w-5 h-5 rounded-full bg-pink-500 flex items-center justify-center">
                  <ShoppingBag className="w-3 h-3 text-white" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-white font-bold text-sm mb-2">会员专区</h3>
        <div className="bg-gradient-to-r from-pink-500/20 to-pink-600/20 rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-white text-sm font-medium">文化传承者</h4>
            <Badge className="bg-pink-500">会员专享</Badge>
          </div>
          <p className="text-gray-300 text-xs mb-2">订阅会员，享受更多文化内容与优惠</p>
          <div className="flex items-center justify-between">
            <div className="text-pink-400 text-sm font-bold">¥49.9/月</div>
            <button className="bg-pink-500 text-white text-xs px-2 py-1 rounded">立即订阅</button>
          </div>
        </div>
      </div>
    </div>
  )
}

// 个人中心屏幕
function ProfileScreen() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-3 mb-4">
        <Avatar className="w-16 h-16 border-2 border-pink-500">
          <AvatarImage src="/diverse-avatars.png" alt="用户头像" />
          <AvatarFallback>用户</AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-white font-bold">文化爱好者</h2>
          <p className="text-gray-400 text-xs">文化爱好者 · 会员</p>
          <div className="flex items-center gap-1 mt-1">
            <div className="h-1 w-24 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full w-1/2 bg-pink-500 rounded-full"></div>
            </div>
            <span className="text-[10px] text-gray-400">Lv.3</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 bg-slate-800/50 rounded-lg p-3">
        {[
          { label: "收藏", value: 12 },
          { label: "关注", value: 45 },
          { label: "粉丝", value: 8 },
          { label: "积分", value: 235 },
        ].map((stat, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="text-white font-bold text-sm">{stat.value}</div>
            <div className="text-gray-400 text-xs">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {[
          { icon: <User className="w-4 h-4" />, label: "个人资料" },
          { icon: <Heart className="w-4 h-4" />, label: "我的收藏" },
          { icon: <MessageSquare className="w-4 h-4" />, label: "我的帖子" },
          { icon: <ShoppingBag className="w-4 h-4" />, label: "我的订单" },
          { icon: <Crown className="w-4 h-4" />, label: "会员中心" },
          { icon: <Bell className="w-4 h-4" />, label: "消息通知" },
          { icon: <Settings className="w-4 h-4" />, label: "设置" },
        ].map((item, index) => (
          <div key={index} className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-pink-400">
                {item.icon}
              </div>
              <span className="text-white text-sm">{item.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>
        ))}
      </div>
    </div>
  )
}
