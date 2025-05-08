"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Heart, Eye, Sparkles, TrendingUp } from "lucide-react"
import { useRouter } from "next/navigation"
import { useCart } from "@/contexts/cart-context"
import { useWishlist } from "@/contexts/wishlist-context"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { LazyImage } from "@/components/lazy-image"
import {
  getRecommendations,
  getPopularProducts,
  getNewProducts,
  recordUserAction,
  UserActionType,
} from "@/lib/recommendation-service"

interface ProductRecommendationsProps {
  userId?: string
  currentProductId?: string
  title?: string
  showTabs?: boolean
}

export function ProductRecommendations({
  userId,
  currentProductId,
  title = "为您推荐",
  showTabs = true,
}: ProductRecommendationsProps) {
  const router = useRouter()
  const { addItem } = useCart()
  const { addItem: addToWishlist, isInWishlist, removeItem: removeFromWishlist } = useWishlist()
  const { user } = useAuth()
  const { toast } = useToast()

  const [activeTab, setActiveTab] = useState("recommended")
  const [recommendedProducts, setRecommendedProducts] = useState<any[]>([])
  const [popularProducts, setPopularProducts] = useState<any[]>([])
  const [newProducts, setNewProducts] = useState<any[]>([])

  // 加载推荐商品
  useEffect(() => {
    try {
      // 获取推荐商品
      const recommendations = getRecommendations(userId || (user ? user.id : null), currentProductId || null, 8)
      setRecommendedProducts(recommendations)

      // 获取热门商品
      const popular = getPopularProducts(8)
      setPopularProducts(popular)

      // 获取新品
      const newItems = getNewProducts(8)
      setNewProducts(newItems)
    } catch (error) {
      console.error("加载推荐商品时出错:", error)
      // 出错时设置空数组，避免渲染错误
      setRecommendedProducts([])
      setPopularProducts([])
      setNewProducts([])
    }
  }, [userId, currentProductId, user])

  // 处理商品点击
  const handleProductClick = (productId: string) => {
    // 记录用户浏览行为
    if (user) {
      try {
        recordUserAction({
          userId: user.id,
          productId,
          type: UserActionType.VIEW,
        })
      } catch (error) {
        console.error("记录用户行为时出错:", error)
      }
    }

    router.push(`/shop/product/${productId}`)
  }

  // 处理添加到购物车
  const handleAddToCart = (product: any, event: React.MouseEvent) => {
    event.stopPropagation()

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      category: product.category,
      quantity: 1,
    })

    // 记录用户添加购物车行为
    if (user) {
      try {
        recordUserAction({
          userId: user.id,
          productId: product.id,
          type: UserActionType.ADD_TO_CART,
        })
      } catch (error) {
        console.error("记录用户行为时出错:", error)
      }
    }

    toast({
      title: "已添加到购物车",
      description: `${product.name} 已添加到购物车`,
    })
  }

  // 处理添加到收藏夹
  const handleToggleWishlist = (product: any, event: React.MouseEvent) => {
    event.stopPropagation()

    if (!user) {
      toast({
        title: "请先登录",
        description: "您需要登录后才能收藏商品",
        variant: "destructive",
      })
      return
    }

    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
      toast({
        title: "已移除收藏",
        description: `${product.name} 已从收藏夹中移除`,
      })
    } else {
      addToWishlist({
        productId: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        category: product.category,
      })

      // 记录用户收藏行为
      try {
        recordUserAction({
          userId: user.id,
          productId: product.id,
          type: UserActionType.WISHLIST,
        })
      } catch (error) {
        console.error("记录用户行为时出错:", error)
      }

      toast({
        title: "已添加到收藏",
        description: `${product.name} 已添加到收藏夹`,
      })
    }
  }

  // 渲染商品卡片
  const renderProductCard = (product: any, index: number) => (
    <motion.div
      key={product.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="h-full"
    >
      <Card
        className="bg-slate-800/50 border-pink-500/20 hover:border-pink-500/50 transition-colors overflow-hidden h-full cursor-pointer"
        onClick={() => handleProductClick(product.id)}
      >
        <div className="aspect-square relative overflow-hidden">
          <LazyImage
            src={product.imageUrl || "/placeholder.svg"}
            alt={product.name}
            width={300}
            height={300}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
          <div className="absolute top-2 right-2 flex flex-col gap-2">
            {product.isNew && <Badge className="bg-blue-500">新品</Badge>}
            {product.isBestseller && <Badge className="bg-amber-500">畅销</Badge>}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 left-2 bg-white/10 backdrop-blur-sm hover:bg-white/20"
            onClick={(e) => handleToggleWishlist(product, e)}
          >
            <Heart className={`w-4 h-4 ${user && isInWishlist(product.id) ? "fill-pink-400 text-pink-400" : ""}`} />
          </Button>
        </div>
        <CardContent className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-medium text-white hover:text-pink-400 transition-colors line-clamp-2">
              {product.name}
            </h3>
            <div className="text-right">
              <div className="text-pink-400 font-bold">¥{product.price.toFixed(2)}</div>
              {product.originalPrice && (
                <div className="text-gray-400 text-sm line-through">¥{product.originalPrice.toFixed(2)}</div>
              )}
            </div>
          </div>
          <div className="flex justify-between mt-3">
            <Button variant="outline" size="sm" className="text-pink-400 border-pink-500/30">
              <Eye className="w-3 h-3 mr-1" />
              详情
            </Button>
            <Button size="sm" className="bg-pink-500 hover:bg-pink-600" onClick={(e) => handleAddToCart(product, e)}>
              <ShoppingCart className="w-3 h-3 mr-1" />
              加入购物车
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{title}</h2>
        {!showTabs && (
          <Button variant="link" className="text-pink-400" onClick={() => router.push("/shop")}>
            查看更多
          </Button>
        )}
      </div>

      {showTabs ? (
        <Tabs defaultValue="recommended" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-slate-800/50 border border-pink-500/30 p-1">
            <TabsTrigger value="recommended" className="data-[state=active]:bg-pink-500">
              <Sparkles className="h-4 w-4 mr-2" />
              推荐商品
            </TabsTrigger>
            <TabsTrigger value="popular" className="data-[state=active]:bg-pink-500">
              <TrendingUp className="h-4 w-4 mr-2" />
              热门商品
            </TabsTrigger>
            <TabsTrigger value="new" className="data-[state=active]:bg-pink-500">
              <Badge className="h-4 mr-2 bg-blue-500">新</Badge>
              新品上市
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recommended" className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {recommendedProducts.length > 0 ? (
                recommendedProducts.map((product, index) => renderProductCard(product, index))
              ) : (
                <div className="col-span-full text-center py-8 text-gray-400">暂无推荐商品</div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="popular" className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {popularProducts.length > 0 ? (
                popularProducts.map((product, index) => renderProductCard(product, index))
              ) : (
                <div className="col-span-full text-center py-8 text-gray-400">暂无热门商品</div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="new" className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {newProducts.length > 0 ? (
                newProducts.map((product, index) => renderProductCard(product, index))
              ) : (
                <div className="col-span-full text-center py-8 text-gray-400">暂无新品</div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {recommendedProducts.slice(0, 4).map((product, index) => renderProductCard(product, index))}
        </div>
      )}
    </div>
  )
}
