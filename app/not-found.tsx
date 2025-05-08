import { Button3d } from "@/components/ui/button-3d"
import { Home } from "lucide-react"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
      <div className="w-16 h-16 rounded-full bg-pink-500/20 flex items-center justify-center mb-6">
        <span className="text-pink-500 text-2xl">404</span>
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">页面未找到</h2>
      <p className="text-gray-400 mb-6 text-center max-w-md">很抱歉，您访问的页面不存在或已被移除。</p>
      <Link href="/">
        <Button3d>
          <Home className="w-4 h-4 mr-2" />
          返回首页
        </Button3d>
      </Link>
    </div>
  )
}
