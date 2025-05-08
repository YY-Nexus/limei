"use client"

import { useState, useEffect, Suspense } from "react"
import dynamic from "next/dynamic"
import { Loader2 } from "lucide-react"

// 动态导入重量级组件
const AdvancedVrExperience = dynamic(
  () => import("@/components/advanced-vr-experience").then((mod) => ({ default: mod.AdvancedVrExperience })),
  {
    loading: () => (
      <div className="h-[400px] md:h-[500px] bg-slate-800/70 border border-pink-500/30 rounded-lg flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-pink-400 animate-spin" />
        <span className="ml-2 text-gray-300">加载3D体验中...</span>
      </div>
    ),
    ssr: false, // 禁用服务器端渲染，因为这个组件依赖浏览器API
  },
)

const InteractionZone = dynamic(
  () => import("@/components/interaction-zone").then((mod) => ({ default: mod.InteractionZone })),
  {
    loading: () => (
      <div className="h-[400px] bg-slate-800/70 border border-pink-500/30 rounded-lg flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-pink-400 animate-spin" />
        <span className="ml-2 text-gray-300">加载交互区域中...</span>
      </div>
    ),
  },
)

export function DynamicComponentLoader({ componentType }: { componentType: "vr" | "interaction" }) {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return (
      <div className="h-[400px] bg-slate-800/70 border border-pink-500/30 rounded-lg flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-pink-400 animate-spin" />
        <span className="ml-2 text-gray-300">初始化中...</span>
      </div>
    )
  }

  return (
    <Suspense
      fallback={
        <div className="h-[400px] bg-slate-800/70 border border-pink-500/30 rounded-lg flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-pink-400 animate-spin" />
          <span className="ml-2 text-gray-300">加载中...</span>
        </div>
      }
    >
      {componentType === "vr" ? <AdvancedVrExperience /> : <InteractionZone />}
    </Suspense>
  )
}
