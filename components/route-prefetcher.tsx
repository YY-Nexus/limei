"use client"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"

// 定义可能的路由路径
const possibleRoutes = [
  "/",
  "/encyclopedia",
  "/encyclopedia/hetu-luoshu",
  "/encyclopedia/plum-blossom",
  "/encyclopedia/li-family",
  "/community",
  "/shop",
]

export function RoutePrefetcher() {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // 获取当前路径在可能路由中的索引
    const currentIndex = possibleRoutes.indexOf(pathname || "/")

    // 安全地预加载路由
    const prefetchSafely = (route: string) => {
      try {
        router.prefetch(route)
      } catch (error) {
        console.error(`Failed to prefetch route: ${route}`, error)
      }
    }

    // 只在客户端执行预加载
    if (typeof window !== "undefined") {
      // 预加载主要路由
      setTimeout(() => {
        prefetchSafely("/encyclopedia")
        prefetchSafely("/community")
        prefetchSafely("/shop")
      }, 1000)
    }
  }, [pathname, router])

  // 这个组件不渲染任何内容
  return null
}
