"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    // 检测用户是否偏好减少动画
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setReducedMotion(prefersReducedMotion)

    // 检查页面是否已经加载
    if (document.readyState === "complete") {
      setTimeout(() => setIsLoading(false), 500)
    } else {
      // 监听页面加载完成事件
      const handleLoad = () => {
        setTimeout(() => setIsLoading(false), 500)
      }

      window.addEventListener("load", handleLoad)

      // 设置最大加载时间，防止无限等待
      const timeout = setTimeout(() => setIsLoading(false), 3000)

      return () => {
        window.removeEventListener("load", handleLoad)
        clearTimeout(timeout)
      }
    }
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900"
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.5 }}
              className="mb-6"
            >
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center">
                <span className="text-white text-4xl font-bold">李</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: reducedMotion ? 0.1 : 0.5 }}
              className="text-2xl font-bold text-white mb-2"
            >
              河洛智联
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: reducedMotion ? 0.1 : 0.5 }}
              className="text-gray-400"
            >
              传承千年智慧，拥抱科技未来
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.7, duration: reducedMotion ? 0.3 : 1 }}
              className="h-1 w-48 mx-auto mt-6 bg-gradient-to-r from-pink-400 to-pink-600 rounded-full origin-left"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
