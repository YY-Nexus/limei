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
  Grid,
  List,
  Heart,
  Share2,
  BookOpen,
  Filter,
  ShoppingCart,
  Settings,
  Clock,
  Award,
  Bookmark,
  Star,
  ChevronRight,
  MapPin,
  Music,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { motion } from "framer-motion"

interface TabletAppPreviewProps {
  orientation: "portrait" | "landscape"
}

export function TabletAppPreview({ orientation }: TabletAppPreviewProps) {
  const [activeScreen, setActiveScreen] = useState<"home" | "encyclopedia" | "community" | "shop" | "profile">("home")
  const [notificationCount, setNotificationCount] = useState(3)

  const handleNavigation = (screen: typeof activeScreen) => {
    setActiveScreen(screen)
  }

  return (
    <div
      className={`relative ${
        orientation === "portrait"
          ? "w-[500px] h-[700px] max-w-full max-h-[80vh]"
          : "w-[700px] h-[500px] max-w-full max-h-[80vh]"
      } bg-slate-900 rounded-[32px] overflow-hidden border-8 border-slate-700 shadow-xl`}
    >
      {/* 状态栏 */}
      <div className="bg-slate-950 h-6 flex items-center justify-between px-4 text-xs text-gray-300">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <span>Wi-Fi</span>
          <span>100%</span>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="flex h-[calc(100%-6rem)]">
        {/* 侧边导航栏 - 仅在横屏模式显示 */}
        {orientation === "landscape" && (
          <div className="w-16 bg-slate-950 flex flex-col items-center py-4 space-y-8">
            <motion.button
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-lg shadow-lg ${
                activeScreen === "home"
                  ? "bg-gradient-to-br from-pink-500 to-pink-600 text-white"
                  : "bg-slate-800/60 text-gray-300 hover:bg-slate-800"
              }`}
              onClick={() => handleNavigation("home")}
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ y: 0, scale: 0.95 }}
            >
              <Home className="w-6 h-6" />
              <span className="text-[10px] mt-0.5">首页</span>
            </motion.button>
            <motion.button
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-lg shadow-lg ${
                activeScreen === "encyclopedia"
                  ? "bg-gradient-to-br from-pink-500 to-pink-600 text-white"
                  : "bg-slate-800/60 text-gray-300 hover:bg-slate-800"
              }`}
              onClick={() => handleNavigation("encyclopedia")}
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ y: 0, scale: 0.95 }}
            >
              <Book className="w-6 h-6" />
              <span className="text-[10px] mt-0.5">百科</span>
            </motion.button>
            <motion.button
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-lg shadow-lg ${
                activeScreen === "community"
                  ? "bg-gradient-to-br from-pink-500 to-pink-600 text-white"
                  : "bg-slate-800/60 text-gray-300 hover:bg-slate-800"
              }`}
              onClick={() => handleNavigation("community")}
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ y: 0, scale: 0.95 }}
            >
              <MessageSquare className="w-6 h-6" />
              <span className="text-[10px] mt-0.5">社区</span>
            </motion.button>
            <motion.button
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-lg shadow-lg ${
                activeScreen === "shop"
                  ? "bg-gradient-to-br from-pink-500 to-pink-600 text-white"
                  : "bg-slate-800/60 text-gray-300 hover:bg-slate-800"
              }`}
              onClick={() => handleNavigation("shop")}
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ y: 0, scale: 0.95 }}
            >
              <ShoppingBag className="w-6 h-6" />
              <span className="text-[10px] mt-0.5">商城</span>
            </motion.button>
            <motion.button
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-lg shadow-lg ${
                activeScreen === "profile"
                  ? "bg-gradient-to-br from-pink-500 to-pink-600 text-white"
                  : "bg-slate-800/60 text-gray-300 hover:bg-slate-800"
              }`}
              onClick={() => handleNavigation("profile")}
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ y: 0, scale: 0.95 }}
            >
              <User className="w-6 h-6" />
              <span className="text-[10px] mt-0.5">我的</span>
            </motion.button>
          </div>
        )}

        {/* 主内容区域 */}
        <div
          className={`${orientation === "landscape" ? "w-[calc(100%-4rem)]" : "w-full"} overflow-y-auto bg-slate-900`}
        >
          {activeScreen === "home" && <TabletHomeScreen orientation={orientation} />}
          {activeScreen === "encyclopedia" && <TabletEncyclopediaScreen orientation={orientation} />}
          {activeScreen === "community" && <TabletCommunityScreen orientation={orientation} />}
          {activeScreen === "shop" && <TabletShopScreen orientation={orientation} />}
          {activeScreen === "profile" && <TabletProfileScreen orientation={orientation} />}
        </div>
      </div>

      {/* 底部导航栏 - 仅在竖屏模式显示 */}
      {orientation === "portrait" && (
        <div className="h-12 bg-slate-950 flex items-center justify-around px-2">
          <motion.button
            className={`flex flex-col items-center justify-center w-16 h-full shadow-lg ${
              activeScreen === "home"
                ? "bg-gradient-to-br from-pink-500 to-pink-600 text-white"
                : "bg-slate-800/60 text-gray-300 hover:bg-slate-800"
            }`}
            onClick={() => handleNavigation("home")}
            whileHover={{ y: -2, scale: 1.05 }}
            whileTap={{ y: 0, scale: 0.95 }}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">首页</span>
          </motion.button>
          <motion.button
            className={`flex flex-col items-center justify-center w-16 h-full shadow-lg ${
              activeScreen === "encyclopedia"
                ? "bg-gradient-to-br from-pink-500 to-pink-600 text-white"
                : "bg-slate-800/60 text-gray-300 hover:bg-slate-800"
            }`}
            onClick={() => handleNavigation("encyclopedia")}
            whileHover={{ y: -2, scale: 1.05 }}
            whileTap={{ y: 0, scale: 0.95 }}
          >
            <Book className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">百科</span>
          </motion.button>
          <motion.button
            className={`flex flex-col items-center justify-center w-16 h-full shadow-lg ${
              activeScreen === "community"
                ? "bg-gradient-to-br from-pink-500 to-pink-600 text-white"
                : "bg-slate-800/60 text-gray-300 hover:bg-slate-800"
            }`}
            onClick={() => handleNavigation("community")}
            whileHover={{ y: -2, scale: 1.05 }}
            whileTap={{ y: 0, scale: 0.95 }}
          >
            <MessageSquare className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">社区</span>
          </motion.button>
          <motion.button
            className={`flex flex-col items-center justify-center w-16 h-full shadow-lg ${
              activeScreen === "shop"
                ? "bg-gradient-to-br from-pink-500 to-pink-600 text-white"
                : "bg-slate-800/60 text-gray-300 hover:bg-slate-800"
            }`}
            onClick={() => handleNavigation("shop")}
            whileHover={{ y: -2, scale: 1.05 }}
            whileTap={{ y: 0, scale: 0.95 }}
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">商城</span>
          </motion.button>
          <motion.button
            className={`flex flex-col items-center justify-center w-16 h-full shadow-lg ${
              activeScreen === "profile"
                ? "bg-gradient-to-br from-pink-500 to-pink-600 text-white"
                : "bg-slate-800/60 text-gray-300 hover:bg-slate-800"
            }`}
            onClick={() => handleNavigation("profile")}
            whileHover={{ y: -2, scale: 1.05 }}
            whileTap={{ y: 0, scale: 0.95 }}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">我的</span>
          </motion.button>
        </div>
      )}
    </div>
  )
}

// 平板首页屏幕
function TabletHomeScreen({ orientation }: { orientation: "portrait" | "landscape" }) {
  return (
    <div className="p-4 space-y-4">
      {/* 顶部栏 */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center mr-2">
            <span className="text-white font-bold">李</span>
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-pink-500">
            河洛智联
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative w-64 h-10">
            <input
              type="text"
              placeholder="搜索文化内容..."
              className="w-full h-full bg-slate-800 rounded-full pl-10 pr-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
          </div>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 relative">
            <Bell className="w-5 h-5 text-gray-300" />
            <span className="absolute top-0 right-0 w-4 h-4 bg-pink-500 rounded-full text-[10px] flex items-center justify-center text-white">
              3
            </span>
          </button>
          <Avatar className="w-10 h-10 border-2 border-pink-500/30">
            <AvatarImage src="/diverse-user-avatars.png" alt="用户头像" />
            <AvatarFallback>用户</AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* 内容区域 */}
      <div className={`grid ${orientation === "landscape" ? "grid-cols-3" : "grid-cols-1"} gap-4`}>
        {/* 左侧/上方区域 */}
        <div className={`${orientation === "landscape" ? "col-span-2" : ""} space-y-4`}>
          {/* 轮播图 */}
          <div className="relative aspect-[21/9] rounded-lg overflow-hidden">
            <img src="/placeholder.svg?key=729gg" alt="河洛文化" className="w-full h-full object-cover" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-white font-bold text-lg">探索河洛文化的智慧宝库</h3>
              <p className="text-gray-200 text-sm mt-1">传承千年智慧，拥抱科技未来</p>
            </div>
            <div className="absolute bottom-4 right-4 flex gap-1">
              <span className="w-2 h-2 rounded-full bg-white"></span>
              <span className="w-2 h-2 rounded-full bg-white/50"></span>
              <span className="w-2 h-2 rounded-full bg-white/50"></span>
            </div>
          </div>

          {/* 快捷入口 */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { icon: <Book className="w-6 h-6" />, label: "文化百科" },
              { icon: <MessageSquare className="w-6 h-6" />, label: "社区" },
              { icon: <ShoppingBag className="w-6 h-6" />, label: "商城" },
              { icon: <User className="w-6 h-6" />, label: "个人中心" },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center bg-slate-800/50 rounded-lg p-3">
                <div className="w-14 h-14 rounded-full bg-slate-700/50 flex items-center justify-center mb-2">
                  <div className="text-pink-400">{item.icon}</div>
                </div>
                <span className="text-sm text-gray-300">{item.label}</span>
              </div>
            ))}
          </div>

          {/* 推荐内容 */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-white font-bold text-lg">推荐内容</h3>
              <div className="flex gap-2">
                <button className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800">
                  <Grid className="w-4 h-4 text-gray-300" />
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800">
                  <List className="w-4 h-4 text-gray-300" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  title: "河图洛书的数理哲学解析",
                  image: "/placeholder.svg?key=ji186",
                  category: "河图洛书",
                  time: "5分钟前",
                },
                {
                  title: "梅花三弄：古琴名曲背后的故事",
                  image: "/placeholder.svg?key=vdrh7",
                  category: "梅花意象",
                  time: "昨天",
                },
                {
                  title: "李氏家族与唐朝文化繁荣",
                  image: "/placeholder.svg?key=0003q",
                  category: "历史文化",
                  time: "3天前",
                },
                {
                  title: "河洛文化在现代设计中的应用",
                  image: "/placeholder.svg?key=aj4fw",
                  category: "文化创新",
                  time: "1周前",
                },
              ].map((item, index) => (
                <div key={index} className="bg-slate-800 rounded-lg overflow-hidden">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-pink-400">{item.category}</span>
                      <span className="text-xs text-gray-400">{item.time}</span>
                    </div>
                    <h4 className="text-white text-sm font-medium line-clamp-2">{item.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧/下方区域 */}
        <div className="space-y-4">
          {/* 用户信息卡片 */}
          <div className="bg-slate-800 rounded-lg p-4">
            <div className="flex items-center mb-4">
              <Avatar className="w-12 h-12 border-2 border-pink-500">
                <AvatarImage src="/diverse-user-avatars.png" alt="用户头像" />
                <AvatarFallback>用户</AvatarFallback>
              </Avatar>
              <div className="ml-3">
                <h4 className="text-white font-medium">李文华</h4>
                <p className="text-gray-400 text-xs">河洛文化爱好者</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-700/50 rounded-lg p-2">
                <div className="text-pink-400 font-medium">42</div>
                <div className="text-gray-400 text-xs">收藏</div>
              </div>
              <div className="bg-slate-700/50 rounded-lg p-2">
                <div className="text-pink-400 font-medium">128</div>
                <div className="text-gray-400 text-xs">关注</div>
              </div>
              <div className="bg-slate-700/50 rounded-lg p-2">
                <div className="text-pink-400 font-medium">1.2k</div>
                <div className="text-gray-400 text-xs">粉丝</div>
              </div>
            </div>
          </div>

          {/* 热门话题 */}
          <div className="bg-slate-800 rounded-lg p-4">
            <h3 className="text-white font-bold text-lg mb-3">热门话题</h3>
            <div className="space-y-3">
              {[
                { tag: "#河洛文化", count: "2.3k讨论" },
                { tag: "#梅花精神", count: "1.8k讨论" },
                { tag: "#古琴艺术", count: "1.5k讨论" },
                { tag: "#传统节气", count: "1.2k讨论" },
              ].map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-pink-400">{item.tag}</span>
                  <span className="text-xs text-gray-400">{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 活动日历 */}
          <div className="bg-slate-800 rounded-lg p-4">
            <h3 className="text-white font-bold text-lg mb-3">近期活动</h3>
            <div className="space-y-3">
              {[
                { title: "河洛文化线上讲座", date: "05月10日 19:00", location: "线上直播" },
                { title: "梅花书画展", date: "05月15日-20日", location: "市文化中心" },
                { title: "古琴雅集", date: "05月25日 14:00", location: "传统文化馆" },
              ].map((item, index) => (
                <div key={index} className="bg-slate-700/30 rounded-lg p-3">
                  <h4 className="text-white text-sm font-medium">{item.title}</h4>
                  <div className="flex items-center text-xs text-gray-400 mt-1">
                    <Clock className="w-3 h-3 mr-1" />
                    <span>{item.date}</span>
                  </div>
                  <div className="flex items-center text-xs text-gray-400 mt-1">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span>{item.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// 平板百科屏幕
function TabletEncyclopediaScreen({ orientation }: { orientation: "portrait" | "landscape" }) {
  return (
    <div className="p-4 space-y-4">
      {/* 顶部搜索栏 */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 h-10">
          <input
            type="text"
            placeholder="搜索河洛文化百科..."
            className="w-full h-full bg-slate-800 rounded-full pl-10 pr-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800">
          <Filter className="w-5 h-5 text-gray-300" />
        </button>
      </div>

      {/* 分类导航 */}
      <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
        {["全部", "河图洛书", "梅花文化", "古琴艺术", "传统节气", "姓氏文化", "河洛地理"].map((category, index) => (
          <div
            key={index}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
              index === 0 ? "bg-pink-500 text-white" : "bg-slate-800 text-gray-300"
            }`}
          >
            {category}
          </div>
        ))}
      </div>

      {/* 百科内容 */}
      <div className={`grid ${orientation === "landscape" ? "grid-cols-2" : "grid-cols-1"} gap-4`}>
        {[
          {
            title: "河图洛书",
            description: "河图洛书是中国古代传说中的两幅图，相传为伏羲氏所作，是易学的重要组成部分。",
            image: "/placeholder.svg?key=yzpbl",
          },
          {
            title: "梅花文化",
            description: "梅花在中国传统文化中象征坚韧、高洁，是文人墨客常咏之物，也是中国十大名花之一。",
            image: "/placeholder.svg?key=iusli",
          },
          {
            title: "古琴艺术",
            description: "古琴是中国传统乐器，有着三千多年的历史，被列入人类非物质文化遗产代表作名录。",
            image: "/placeholder.svg?height=200&width=300&query=traditional chinese guqin instrument",
          },
          {
            title: "李氏家族文化",
            description: "李氏是中国历史上的大姓之一，唐朝皇室姓李，对中国文化发展有着深远影响。",
            image: "/placeholder.svg?height=200&width=300&query=tang dynasty li family cultural heritage",
          },
        ].map((item, index) => (
          <div key={index} className="bg-slate-800 rounded-lg overflow-hidden flex flex-col">
            <div className="aspect-video overflow-hidden">
              <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-300 text-sm flex-1">{item.description}</p>
              <div className="flex justify-between items-center mt-4">
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1 text-gray-400 text-xs">
                    <Bookmark className="w-4 h-4" />
                    <span>收藏</span>
                  </button>
                  <button className="flex items-center gap-1 text-gray-400 text-xs">
                    <Share2 className="w-4 h-4" />
                    <span>分享</span>
                  </button>
                </div>
                <button className="text-pink-400 text-sm flex items-center">
                  <span>查看详情</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 推荐阅读 */}
      <div>
        <h3 className="text-white font-bold text-lg mb-3">推荐阅读</h3>
        <div className="space-y-3">
          {[
            { title: "河洛文化与易经的关系", views: "2.3k阅读" },
            { title: "梅花三弄：古琴名曲的文化内涵", views: "1.8k阅读" },
            { title: "李氏家族与唐朝文化繁荣的关系", views: "1.5k阅读" },
          ].map((item, index) => (
            <div key={index} className="bg-slate-700/30 rounded-lg p-3 flex justify-between items-center">
              <h4 className="text-white text-sm font-medium">{item.title}</h4>
              <span className="text-xs text-gray-400">{item.views}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// 平板社区屏幕
function TabletCommunityScreen({ orientation }: { orientation: "portrait" | "landscape" }) {
  const 河图洛书与现代科学 = "河图洛书与现代科学"
  return (
    <div className="p-4 space-y-4">
      {/* 顶部栏 */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-white">社区交流</h2>
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800">
            <Search className="w-5 h-5 text-gray-300" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800">
            <Bell className="w-5 h-5 text-gray-300" />
          </button>
        </div>
      </div>

      {/* 分类标签 */}
      <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
        {["推荐", "最新", "热门", "关注", "问答", "活动", "创作"].map((category, index) => (
          <div
            key={index}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
              index === 0 ? "bg-pink-500 text-white" : "bg-slate-800 text-gray-300"
            }`}
          >
            {category}
          </div>
        ))}
      </div>

      {/* 社区帖子 */}
      <div className="space-y-4">
        {[
          {
            author: "梅花爱好者",
            avatar: "/placeholder.svg?height=40&width=40&query=chinese woman avatar",
            time: "2小时前",
            content: "今天去了梅花展，分享一些照片，河洛地区的梅花品种真是丰富多彩！",
            image: "/placeholder.svg?height=300&width=500&query=plum blossom exhibition",
            likes: 42,
            comments: 15,
            shares: 5,
          },
          {
            author: "古琴研习者",
            avatar: "/placeholder.svg?height=40&width=40&query=chinese man avatar",
            time: "昨天",
            content: "关于《梅花三弄》的演奏技巧，有哪些心得可以分享？我在练习时总是难以表达出那种梅花的韵味。",
            image: "",
            likes: 38,
            comments: 24,
            shares: 3,
          },
          {
            author: "河洛文化研究会",
            avatar: "/placeholder.svg?height=40&width=40&query=cultural organization logo",
            time: "3天前",
            content: `我们将于下周六举办"${河图洛书与现代科学}"的线上讲座，欢迎各位文化爱好者参加！`,
            image: "/placeholder.svg?height=300&width=500&query=online cultural lecture",
            likes: 86,
            comments: 32,
            shares: 28,
          },
        ].map((post, index) => (
          <div key={index} className="bg-slate-800 rounded-lg p-4">
            {/* 帖子头部 */}
            <div className="flex items-center mb-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src={post.avatar || "/placeholder.svg"} alt={post.author} />
                <AvatarFallback>{post.author[0]}</AvatarFallback>
              </Avatar>
              <div className="ml-3">
                <h4 className="text-white font-medium">{post.author}</h4>
                <p className="text-gray-400 text-xs">{post.time}</p>
              </div>
            </div>

            {/* 帖子内容 */}
            <div className="mb-3">
              <p className="text-gray-300 text-sm">{post.content}</p>
              {post.image && (
                <div className="mt-3 rounded-lg overflow-hidden">
                  <img src={post.image || "/placeholder.svg"} alt="帖子图片" className="w-full h-auto" />
                </div>
              )}
            </div>

            {/* 帖子互动 */}
            <div className="flex justify-between items-center pt-2 border-t border-slate-700">
              <button className="flex items-center gap-1 text-gray-400 text-sm">
                <Heart className="w-4 h-4" />
                <span>{post.likes}</span>
              </button>
              <button className="flex items-center gap-1 text-gray-400 text-sm">
                <MessageSquare className="w-4 h-4" />
                <span>{post.comments}</span>
              </button>
              <button className="flex items-center gap-1 text-gray-400 text-sm">
                <Share2 className="w-4 h-4" />
                <span>{post.shares}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 热门话题 */}
      {orientation === "landscape" && (
        <div className="bg-slate-800 rounded-lg p-4">
          <h3 className="text-white font-bold text-lg mb-3">热门话题</h3>
          <div className="space-y-3">
            {[
              { tag: "#河洛文化传承", count: "2.3k讨论" },
              { tag: "#梅花摄影大赛", count: "1.8k讨论" },
              { tag: "#古琴雅集活动", count: "1.5k讨论" },
              { tag: "#李氏家族研究", count: "1.2k讨论" },
            ].map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-pink-400">{item.tag}</span>
                <span className="text-xs text-gray-400">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// 平板商城屏幕
function TabletShopScreen({ orientation }: { orientation: "portrait" | "landscape" }) {
  return (
    <div className="p-4 space-y-4">
      {/* 顶部栏 */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-white">文化商城</h2>
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800">
            <Search className="w-5 h-5 text-gray-300" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 relative">
            <ShoppingCart className="w-5 h-5 text-gray-300" />
            <span className="absolute top-0 right-0 w-4 h-4 bg-pink-500 rounded-full text-[10px] flex items-center justify-center text-white">
              2
            </span>
          </button>
        </div>
      </div>

      {/* 商品分类 */}
      <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
        {["全部", "文创产品", "古琴乐器", "书籍", "艺术品", "茶器", "服饰"].map((category, index) => (
          <div
            key={index}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
              index === 0 ? "bg-pink-500 text-white" : "bg-slate-800 text-gray-300"
            }`}
          >
            {category}
          </div>
        ))}
      </div>

      {/* 促销横幅 */}
      <div className="relative aspect-[21/9] rounded-lg overflow-hidden">
        <img
          src="/placeholder.svg?height=200&width=600&query=traditional chinese cultural products promotion"
          alt="文化商品促销"
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <h3 className="text-white font-bold text-lg">文化传承季特惠</h3>
          <p className="text-gray-200 text-sm mt-1">精选文化产品，限时8折起</p>
        </div>
      </div>

      {/* 商品列表 */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-bold text-lg">精选商品</h3>
          <button className="text-pink-400 text-sm flex items-center">
            <span>查看全部</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className={`grid ${orientation === "landscape" ? "grid-cols-4" : "grid-cols-2"} gap-3`}>
          {[
            {
              title: "传统古琴 - 梅花款",
              price: "¥3,800",
              originalPrice: "¥4,200",
              image: "/placeholder.svg?height=200&width=200&query=traditional chinese guqin instrument",
              rating: 4.8,
            },
            {
              title: "河图洛书丝绸手帕",
              price: "¥128",
              originalPrice: "¥168",
              image: "/placeholder.svg?height=200&width=200&query=silk handkerchief with chinese pattern",
              rating: 4.6,
            },
            {
              title: "梅花刺绣茶席",
              price: "¥580",
              originalPrice: "¥680",
              image: "/placeholder.svg?height=200&width=200&query=embroidered tea mat with plum blossom",
              rating: 4.9,
            },
            {
              title: "《河洛文化解析》精装书",
              price: "¥98",
              originalPrice: "¥128",
              image: "/placeholder.svg?height=200&width=200&query=hardcover book about chinese culture",
              rating: 4.7,
            },
          ].map((product, index) => (
            <div key={index} className="bg-slate-800 rounded-lg overflow-hidden">
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3">
                <h4 className="text-white text-sm font-medium line-clamp-2">{product.title}</h4>
                <div className="flex items-center justify-between mt-2">
                  <div>
                    <span className="text-pink-400 font-bold">{product.price}</span>
                    <span className="text-gray-400 text-xs line-through ml-1">{product.originalPrice}</span>
                  </div>
                  <div className="flex items-center text-xs">
                    <Star className="w-3 h-3 text-yellow-400 mr-1" />
                    <span className="text-gray-300">{product.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 热销榜单 */}
      <div>
        <h3 className="text-white font-bold text-lg mb-3">热销榜单</h3>
        <div className="space-y-3">
          {[
            { title: "梅花刺绣真丝围巾", sales: "已售1,234件" },
            { title: "河洛文化主题茶具套装", sales: "已售986件" },
            { title: "古琴入门教程套装", sales: "已售875件" },
          ].map((item, index) => (
            <div key={index} className="bg-slate-700/30 rounded-lg p-3 flex justify-between items-center">
              <div className="flex items-center">
                <div className="w-6 h-6 rounded-full bg-pink-500 flex items-center justify-center text-white text-xs mr-3">
                  {index + 1}
                </div>
                <h4 className="text-white text-sm font-medium">{item.title}</h4>
              </div>
              <span className="text-xs text-gray-400">{item.sales}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// 平板个人中心屏幕
function TabletProfileScreen({ orientation }: { orientation: "portrait" | "landscape" }) {
  return (
    <div className="p-4 space-y-4">
      {/* 顶部栏 */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-white">个人中心</h2>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800">
          <Settings className="w-5 h-5 text-gray-300" />
        </button>
      </div>

      {/* 用户信息卡片 */}
      <div className="bg-slate-800 rounded-lg p-4">
        <div className="flex items-center">
          <Avatar className="w-16 h-16 border-2 border-pink-500">
            <AvatarImage src="/placeholder.svg?height=64&width=64&query=chinese user avatar" alt="用户头像" />
            <AvatarFallback>李</AvatarFallback>
          </Avatar>
          <div className="ml-4">
            <h3 className="text-white font-bold text-lg">李文华</h3>
            <p className="text-gray-400 text-sm">河洛文化爱好者</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-pink-500/20 text-pink-400 text-xs px-2 py-0.5 rounded-full">文化达人</span>
              <span className="bg-slate-700 text-gray-300 text-xs px-2 py-0.5 rounded-full">Lv.8</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2 text-center mt-4">
          <div className="bg-slate-700/50 rounded-lg p-2">
            <div className="text-pink-400 font-medium">42</div>
            <div className="text-gray-400 text-xs">收藏</div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-2">
            <div className="text-pink-400 font-medium">128</div>
            <div className="text-gray-400 text-xs">关注</div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-2">
            <div className="text-pink-400 font-medium">1.2k</div>
            <div className="text-gray-400 text-xs">粉丝</div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-2">
            <div className="text-pink-400 font-medium">56</div>
            <div className="text-gray-400 text-xs">发布</div>
          </div>
        </div>
      </div>

      {/* 功能区域 */}
      <div className={`grid ${orientation === "landscape" ? "grid-cols-2" : "grid-cols-1"} gap-4`}>
        {/* 我的收藏 */}
        <div className="bg-slate-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white font-bold text-lg">我的收藏</h3>
            <button className="text-pink-400 text-sm">查看全部</button>
          </div>
          <div className="space-y-3">
            {[
              { title: "河图洛书的数理哲学解析", type: "文章" },
              { title: "梅花三弄：古琴名曲背后的故事", type: "文章" },
              { title: "传统古琴 - 梅花款", type: "商品" },
            ].map((item, index) => (
              <div key={index} className="flex justify-between items-center bg-slate-700/30 rounded-lg p-3">
                <h4 className="text-white text-sm font-medium">{item.title}</h4>
                <span className="text-xs text-gray-400">{item.type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 学习记录 */}
        <div className="bg-slate-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white font-bold text-lg">学习记录</h3>
            <button className="text-pink-400 text-sm">查看全部</button>
          </div>
          <div className="space-y-3">
            {[
              { title: "河洛文化基础知识", progress: 80 },
              { title: "梅花意象与文化内涵", progress: 65 },
              { title: "古琴入门教程", progress: 30 },
            ].map((item, index) => (
              <div key={index} className="bg-slate-700/30 rounded-lg p-3">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-white text-sm font-medium">{item.title}</h4>
                  <span className="text-xs text-gray-400">{item.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-600 rounded-full overflow-hidden">
                  <div className="h-full bg-pink-500 rounded-full" style={{ width: `${item.progress}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 我的订单 */}
        <div className="bg-slate-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white font-bold text-lg">我的订单</h3>
            <button className="text-pink-400 text-sm">查看全部</button>
          </div>
          <div className="grid grid-cols-4 text-center mb-3">
            {[
              { icon: <Clock className="w-5 h-5" />, label: "待付款" },
              { icon: <ShoppingBag className="w-5 h-5" />, label: "待发货" },
              { icon: <ShoppingCart className="w-5 h-5" />, label: "待收货" },
              { icon: <MessageSquare className="w-5 h-5" />, label: "待评价" },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-pink-400 mb-1">
                  {item.icon}
                </div>
                <span className="text-gray-300 text-xs">{item.label}</span>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            {[
              { title: "梅花刺绣茶席", status: "已发货", date: "2023-05-01" },
              { title: "《河洛文化解析》精装书", status: "待评价", date: "2023-04-25" },
            ].map((item, index) => (
              <div key={index} className="flex justify-between items-center bg-slate-700/30 rounded-lg p-3">
                <div>
                  <h4 className="text-white text-sm font-medium">{item.title}</h4>
                  <p className="text-gray-400 text-xs">{item.date}</p>
                </div>
                <span className="text-pink-400 text-xs">{item.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 我的成就 */}
        <div className="bg-slate-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white font-bold text-lg">我的成就</h3>
            <button className="text-pink-400 text-sm">查看全部</button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { title: "文化探索者", icon: <BookOpen className="w-6 h-6" />, unlocked: true },
              { title: "梅花鉴赏家", icon: <Award className="w-6 h-6" />, unlocked: true },
              { title: "古琴初学者", icon: <Music className="w-6 h-6" />, unlocked: true },
              { title: "河洛学者", icon: <BookOpen className="w-6 h-6" />, unlocked: false },
              { title: "文化传承人", icon: <Award className="w-6 h-6" />, unlocked: false },
              { title: "社区活跃者", icon: <MessageSquare className="w-6 h-6" />, unlocked: false },
            ].map((item, index) => (
              <div
                key={index}
                className={`flex flex-col items-center justify-center p-3 rounded-lg ${
                  item.unlocked ? "bg-pink-500/20" : "bg-slate-700/30"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                    item.unlocked ? "text-pink-400" : "text-gray-500"
                  }`}
                >
                  {item.icon}
                </div>
                <span className={`text-xs text-center ${item.unlocked ? "text-pink-400" : "text-gray-500"}`}>
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
