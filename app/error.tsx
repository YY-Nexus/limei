"use client"

import { useEffect } from "react"
import { Button3d } from "@/components/ui/button-3d"
import { RefreshCw } from "lucide-react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // 记录错误到错误报告服务
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
      <div className="w-16 h-16 rounded-full bg-pink-500/20 flex items-center justify-center mb-6">
        <span className="text-pink-500 text-2xl">!</span>
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">出现了一些问题</h2>
      <p className="text-gray-400 mb-6 text-center max-w-md">
        很抱歉，应用程序遇到了意外错误。我们已记录此问题并正在努力修复。
      </p>
      <Button3d onClick={reset}>
        <RefreshCw className="w-4 h-4 mr-2" />
        重试
      </Button3d>
    </div>
  )
}
