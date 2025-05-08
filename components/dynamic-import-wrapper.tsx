"use client"

import type React from "react"

import { useState, useEffect, Suspense } from "react"
import dynamic from "next/dynamic"

interface DynamicImportWrapperProps {
  componentPath: string
  componentProps?: Record<string, any>
  fallback?: React.ReactNode
}

export function DynamicImportWrapper({ componentPath, componentProps = {}, fallback }: DynamicImportWrapperProps) {
  const [Component, setComponent] = useState<React.ComponentType<any> | null>(null)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const loadComponent = async () => {
      try {
        // 动态导入组件
        const DynamicComponent = dynamic(() =>
          import(`@/${componentPath}`).then((mod) => {
            // 处理默认导出和命名导出
            const Component = mod.default || mod[componentPath.split("/").pop() || ""]
            if (!Component) {
              throw new Error(`无法加载组件: ${componentPath}`)
            }
            return Component
          }),
        )

        setComponent(() => DynamicComponent)
      } catch (err) {
        console.error(`加载组件失败: ${componentPath}`, err)
        setError(err instanceof Error ? err : new Error(String(err)))
      }
    }

    loadComponent()
  }, [componentPath])

  if (error) {
    return (
      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-md text-red-500">
        <p className="font-medium">加载组件失败</p>
        <p className="text-sm mt-1">{error.message}</p>
      </div>
    )
  }

  if (!Component) {
    return fallback || <div className="animate-pulse h-40 bg-slate-800/50 rounded-md"></div>
  }

  return (
    <Suspense fallback={fallback || <div className="animate-pulse h-40 bg-slate-800/50 rounded-md"></div>}>
      <Component {...componentProps} />
    </Suspense>
  )
}
