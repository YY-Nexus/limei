"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useWishlist } from "@/contexts/wishlist-context"
import { useCart } from "@/contexts/cart-context"
import { useToast } from "@/hooks/use-toast"
import { Heart, ShoppingCart, Trash2, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { checkStockStatus } from "@/lib/inventory-service"

export function WishlistSection() {
  const { items, removeItem, clearWishlist } = useWishlist()
  const { addItem } = useCart()
  const { toast } = useToast()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  // 处理添加到购物车
  const handleAddToCart = (item: any) => {
    // 检查库存
    const stockStatus = checkStockStatus(item.productId)

    if (!stockStatus.inStock) {
      toast({
        title: "商品已售罄",
        description: "该商品目前无货，无法添加到购物车",
        variant: "destructive",
      })
      return
    }

    addItem({
      id: item.productId,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl,
      category: item.category,
      quantity: 1,
    })

    toast({
      title: "已添加到购物车",
      description: `${item.name} 已添加到购物车`,
    })
  }

  // 处理移除收藏
  const handleRemove = (productId: string, name: string) => {
    removeItem(productId)

    toast({
      title: "已移除收藏",
      description: `${name} 已从收藏夹中移除`,
    })
  }

  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  // 筛选收藏商品
  const filteredItems = searchQuery
    ? items.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : items

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 rounded-lg p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-xl font-bold">我的收藏</h2>
          <div className="flex gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none sm:w-64">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="搜索收藏..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-slate-700 border-slate-600"
              />
            </div>
            {items.length > 0 && (
              <Button
                variant="outline"
                className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                onClick={() => {
                  clearWishlist()
                  toast({
                    title: "收藏夹已清空",
                    description: "所有商品已从收藏夹中移除",
                  })
                }}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                清空
              </Button>
            )}
          </div>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">您的收藏夹是空的</h3>
            <p className="text-gray-400 mb-6">浏览商城，收藏您喜欢的商品</p>
            <Button className="bg-pink-500 hover:bg-pink-600" onClick={() => router.push("/shop")}>
              浏览商城
            </Button>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">未找到匹配的收藏商品</h3>
            <p className="text-gray-400 mb-6">尝试使用其他关键词搜索</p>
            <Button variant="outline" className="border-pink-500/30" onClick={() => setSearchQuery("")}>
              清除搜索
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item) => {
              const stockStatus = checkStockStatus(item.productId)

              return (
                <motion.div
                  key={item.productId}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-slate-700/30 rounded-lg overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-square">
                    <img
                      src={item.imageUrl || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      onClick={() => router.push(`/shop/product/${item.productId}`)}
                      style={{ cursor: "pointer" }}
                    />
                    {!stockStatus.inStock && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">已售罄</span>
                      </div>
                    )}
                    <button
                      className="absolute top-2 right-2 w-8 h-8 bg-red-500/80 rounded-full flex items-center justify-center text-white"
                      onClick={() => handleRemove(item.productId, item.name)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3
                      className="font-medium text-white mb-1 hover:text-pink-400 cursor-pointer"
                      onClick={() => router.push(`/shop/product/${item.productId}`)}
                    >
                      {item.name}
                    </h3>
                    <div className="text-sm text-gray-400 mb-2">{item.category}</div>
                    <div className="text-sm text-gray-400 mb-4">收藏于 {formatDate(item.addedAt)}</div>
                    <div className="mt-auto flex justify-between items-center">
                      <span className="font-bold text-pink-400">¥{item.price.toFixed(2)}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-pink-500/30"
                        onClick={() => handleAddToCart(item)}
                        disabled={!stockStatus.inStock}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        {stockStatus.inStock ? "加入购物车" : "已售罄"}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
