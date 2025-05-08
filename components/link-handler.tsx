"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import type { ReactNode } from "react"

interface LinkHandlerProps {
  href: string
  children: ReactNode
  className?: string
  ariaLabel?: string
  onClick?: () => void
}

export function LinkHandler({ href, children, className, ariaLabel, onClick }: LinkHandlerProps) {
  const router = useRouter()

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()

    // 如果是锚点链接，平滑滚动到目标位置
    if (href.startsWith("#")) {
      const targetId = href.substring(1)
      const targetElement = document.getElementById(targetId)

      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" })
      }
    }
    // 如果是内部链接，使用Next.js路由
    else if (href.startsWith("/")) {
      router.push(href)
    }
    // 外部链接
    else {
      window.open(href, "_blank", "noopener,noreferrer")
    }

    // 执行额外的点击回调
    if (onClick) {
      onClick()
    }
  }

  return (
    <a href={href} onClick={handleClick} className={className} aria-label={ariaLabel}>
      {children}
    </a>
  )
}
