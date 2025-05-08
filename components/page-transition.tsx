"use client"

import type React from "react"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

interface PageTransitionProps {
  children: React.ReactNode
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname()
  const [isFirstRender, setIsFirstRender] = useState(true)
  const [key, setKey] = useState("")

  useEffect(() => {
    // 首次渲染不需要过渡动画
    setIsFirstRender(false)

    // 设置key以触发动画
    if (pathname) {
      setKey(pathname)
    }
  }, [pathname])

  // 如果是首次渲染或没有pathname，直接返回children
  if (isFirstRender || !pathname) {
    return <>{children}</>
  }

  const variants = {
    hidden: { opacity: 0, y: 20 },
    enter: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={key}
        initial="hidden"
        animate="enter"
        exit="exit"
        variants={variants}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="min-h-screen"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
