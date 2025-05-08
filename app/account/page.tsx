"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { LayoutWrapper } from "../layout-wrapper"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { ProfileSection } from "@/components/account/profile-section"
import { OrdersSection } from "@/components/account/orders-section"
import { WishlistSection } from "@/components/account/wishlist-section"
import { User, Package, Heart, LogOut, Settings } from "lucide-react"
import { AuthModal } from "@/components/auth/auth-modal"

export default function AccountPage() {
  const { user, isLoading, logout } = useAuth()
  const [activeTab, setActiveTab] = useState("profile")
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const router = useRouter()

  // 如果用户未登录且加载完成，显示登录模态框
  useEffect(() => {
    if (!isLoading && !user) {
      setIsAuthModalOpen(true)
    }
  }, [user, isLoading])

  // 处理登录成功
  const handleAuthSuccess = () => {
    setIsAuthModalOpen(false)
  }

  // 处理登出
  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (isLoading) {
    return (
      <LayoutWrapper>
        <div className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white pt-20">
          <div className="container mx-auto px-4 py-12">
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
            </div>
          </div>
        </div>
      </LayoutWrapper>
    )
  }

  return (
    <LayoutWrapper>
      <main className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white relative z-10 pt-20">
        <div className="container mx-auto px-4 py-12">
          {user ? (
            <>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col md:flex-row gap-8"
              >
                {/* 侧边栏 */}
                <div className="w-full md:w-64 shrink-0">
                  <div className="bg-slate-800/50 rounded-lg p-6 mb-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-20 h-20 rounded-full overflow-hidden mb-4">
                        <img
                          src={user.avatar || "/diverse-avatars.png"}
                          alt={user.username}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h2 className="text-xl font-bold text-white">{user.username}</h2>
                      <p className="text-sm text-gray-400">{user.email}</p>
                      <div className="mt-2">
                        <span className="inline-block bg-pink-500/20 text-pink-400 text-xs px-2 py-1 rounded">
                          {user.role === "admin" ? "管理员" : "会员"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-800/50 rounded-lg overflow-hidden">
                    <TabsList className="flex flex-col w-full bg-transparent h-auto rounded-none">
                      <TabsTrigger
                        value="profile"
                        onClick={() => setActiveTab("profile")}
                        className={`justify-start px-6 py-3 h-auto ${
                          activeTab === "profile" ? "bg-pink-500/20 text-pink-400" : "hover:bg-slate-700/50"
                        }`}
                      >
                        <User className="mr-2 h-4 w-4" />
                        个人资料
                      </TabsTrigger>
                      <TabsTrigger
                        value="orders"
                        onClick={() => setActiveTab("orders")}
                        className={`justify-start px-6 py-3 h-auto ${
                          activeTab === "orders" ? "bg-pink-500/20 text-pink-400" : "hover:bg-slate-700/50"
                        }`}
                      >
                        <Package className="mr-2 h-4 w-4" />
                        我的订单
                      </TabsTrigger>
                      <TabsTrigger
                        value="wishlist"
                        onClick={() => setActiveTab("wishlist")}
                        className={`justify-start px-6 py-3 h-auto ${
                          activeTab === "wishlist" ? "bg-pink-500/20 text-pink-400" : "hover:bg-slate-700/50"
                        }`}
                      >
                        <Heart className="mr-2 h-4 w-4" />
                        我的收藏
                      </TabsTrigger>
                      <TabsTrigger
                        value="settings"
                        onClick={() => setActiveTab("settings")}
                        className={`justify-start px-6 py-3 h-auto ${
                          activeTab === "settings" ? "bg-pink-500/20 text-pink-400" : "hover:bg-slate-700/50"
                        }`}
                      >
                        <Settings className="mr-2 h-4 w-4" />
                        账户设置
                      </TabsTrigger>
                      <Button
                        variant="ghost"
                        className="justify-start px-6 py-3 h-auto rounded-none hover:bg-red-500/20 hover:text-red-400"
                        onClick={handleLogout}
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        退出登录
                      </Button>
                    </TabsList>
                  </div>
                </div>

                {/* 主内容区 */}
                <div className="flex-1">
                  <Tabs value={activeTab} className="w-full">
                    <TabsContent value="profile" className="mt-0">
                      <ProfileSection />
                    </TabsContent>
                    <TabsContent value="orders" className="mt-0">
                      <OrdersSection />
                    </TabsContent>
                    <TabsContent value="wishlist" className="mt-0">
                      <WishlistSection />
                    </TabsContent>
                    <TabsContent value="settings" className="mt-0">
                      <div className="bg-slate-800/50 rounded-lg p-6">
                        <h2 className="text-xl font-bold mb-4">账户设置</h2>
                        <p className="text-gray-400">账户设置功能正在开发中...</p>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </motion.div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-64">
              <h2 className="text-2xl font-bold mb-4">请登录以访问您的账户</h2>
              <Button className="bg-pink-500 hover:bg-pink-600" onClick={() => setIsAuthModalOpen(true)}>
                登录 / 注册
              </Button>
            </div>
          )}
        </div>
      </main>

      <AuthModal open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen} onSuccess={handleAuthSuccess} />
    </LayoutWrapper>
  )
}
