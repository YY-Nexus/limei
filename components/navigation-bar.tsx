"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { AuthModal } from "@/components/auth/auth-modal"
import { Menu, X, Home, Book, Users, ShoppingBag, Heart, Package, User, LogOut } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function NavigationBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const pathname = usePathname()
  const { user, logout } = useAuth()

  // 监听滚动事件
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // 导航链接
  const navLinks = [
    { href: "/", label: "首页", icon: <Home className="w-4 h-4 mr-2" /> },
    { href: "/encyclopedia", label: "文化百科", icon: <Book className="w-4 h-4 mr-2" /> },
    { href: "/community", label: "文化社区", icon: <Users className="w-4 h-4 mr-2" /> },
    { href: "/shop", label: "文化商城", icon: <ShoppingBag className="w-4 h-4 mr-2" /> },
  ]

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-slate-900/90 backdrop-blur-md shadow-md" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-white">河洛文明</span>
              <span className="ml-2 text-xl font-medium text-pink-400">·</span>
              <span className="ml-2 text-xl font-medium text-pink-400 font-['Ma_Shan_Zheng']">木子木每</span>
            </Link>

            {/* 桌面导航 */}
            <nav className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? "text-pink-400 bg-pink-500/10"
                      : "text-gray-300 hover:text-white hover:bg-slate-800"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar>
                        <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.username} />
                        <AvatarFallback>{user.username.charAt(0)}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 bg-slate-800 border-slate-700 text-white" align="end">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium">{user.username}</p>
                        <p className="text-xs text-gray-400">{user.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-slate-700" />
                    <DropdownMenuItem
                      className="cursor-pointer hover:bg-slate-700 focus:bg-slate-700"
                      onClick={() => (window.location.href = "/account")}
                    >
                      <User className="mr-2 h-4 w-4" />
                      <span>个人中心</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="cursor-pointer hover:bg-slate-700 focus:bg-slate-700"
                      onClick={() => (window.location.href = "/account?tab=orders")}
                    >
                      <Package className="mr-2 h-4 w-4" />
                      <span>我的订单</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="cursor-pointer hover:bg-slate-700 focus:bg-slate-700"
                      onClick={() => (window.location.href = "/account?tab=wishlist")}
                    >
                      <Heart className="mr-2 h-4 w-4" />
                      <span>我的收藏</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-slate-700" />
                    <DropdownMenuItem
                      className="cursor-pointer text-red-400 hover:bg-red-500/10 focus:bg-red-500/10"
                      onClick={() => logout()}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>退出登录</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button className="ml-4 bg-pink-500 hover:bg-pink-600" onClick={() => setIsAuthModalOpen(true)}>
                  登录 / 注册
                </Button>
              )}
            </nav>

            {/* 移动端菜单按钮 */}
            <div className="md:hidden flex items-center">
              {user && (
                <Button variant="ghost" className="relative h-8 w-8 rounded-full mr-2">
                  <Avatar>
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.username} />
                    <AvatarFallback>{user.username.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Button>
              )}
              <Button variant="ghost" size="icon" className="text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* 移动端菜单 */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-slate-900/95 pt-20 md:hidden"
          >
            <nav className="container mx-auto px-4 py-6 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-3 rounded-md text-lg font-medium flex items-center ${
                    pathname === link.href
                      ? "text-pink-400 bg-pink-500/10"
                      : "text-gray-300 hover:text-white hover:bg-slate-800"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.icon}
                  {link.label}
                </Link>
              ))}

              {user ? (
                <>
                  <Link
                    href="/account"
                    className="px-4 py-3 rounded-md text-lg font-medium flex items-center text-gray-300 hover:text-white hover:bg-slate-800"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User className="w-4 h-4 mr-2" />
                    个人中心
                  </Link>
                  <Link
                    href="/account?tab=orders"
                    className="px-4 py-3 rounded-md text-lg font-medium flex items-center text-gray-300 hover:text-white hover:bg-slate-800"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Package className="w-4 h-4 mr-2" />
                    我的订单
                  </Link>
                  <Link
                    href="/account?tab=wishlist"
                    className="px-4 py-3 rounded-md text-lg font-medium flex items-center text-gray-300 hover:text-white hover:bg-slate-800"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    我的收藏
                  </Link>
                  <button
                    className="px-4 py-3 rounded-md text-lg font-medium flex items-center text-red-400 hover:bg-red-500/10 w-full text-left"
                    onClick={() => {
                      logout()
                      setIsMenuOpen(false)
                    }}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    退出登录
                  </button>
                </>
              ) : (
                <Button
                  className="w-full bg-pink-500 hover:bg-pink-600 py-6 text-lg"
                  onClick={() => {
                    setIsMenuOpen(false)
                    setIsAuthModalOpen(true)
                  }}
                >
                  登录 / 注册
                </Button>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 登录/注册模态框 */}
      <AuthModal open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen} />
    </>
  )
}
