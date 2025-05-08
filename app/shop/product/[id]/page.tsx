"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { LayoutWrapper } from "@/app/layout-wrapper"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ShoppingCart, Heart, ArrowLeft, Share2 } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useWishlist } from "@/contexts/wishlist-context"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { getProductById } from "@/lib/shop-data"
import { ProductReviews } from "@/components/shop/product-reviews"
import { ProductRecommendations } from "@/components/shop/product-recommendations"
import { LazyImage } from "@/components/lazy-image"
import { recordUserAction, UserActionType } from "@/lib/recommendation-service"

export default function ProductPage() {
  const params = useParams()
  const productId = params.id as string
  const { addItem } = useCart()
  const { addItem: addToWishlist, isInWishlist, removeItem: removeFromWishlist } = useWishlist()
  const { user } = useAuth()
  const { toast } = useToast()

  const [product, setProduct] = useState<any>(null)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState("description")
  const [isLoading, setIsLoading] = useState(true)

  // 加载商品数据
  useEffect(() => {
    try {
      setIsLoading(true)
      const fetchedProduct = getProductById(productId)
      setProduct(fetchedProduct)

      // 记录用户浏览行为
      if (user && fetchedProduct) {
        recordUserAction({
          userId: user.id,
          productId: fetchedProduct.id,
          type: UserActionType.VIEW,
        })
      }

      setIsLoading(false)
    } catch (error) {
      console.error("加载商品数据时出错:", error)
      setIsLoading(false)
    }
  }, [productId, user])

  // 处理添加到购物车
  const handleAddToCart = () => {
    if (!product) return

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      category: product.category,
      quantity,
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
      description: `${product.name} x ${quantity} 已添加到购物车`,
    })
  }

  // 处理添加到收藏夹
  const handleToggleWishlist = () => {
    if (!product) return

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

  // 处理数量变化
  const handleQuantityChange = (value: number) => {
    if (value < 1) return
    if (product && product.stock && value > product.stock) {
      toast({
        title: "库存不足",
        description: `当前商品库存仅剩 ${product.stock} 件`,
        variant: "destructive",
      })
      return
    }
    setQuantity(value)
  }

  // 渲染加载状态
  if (isLoading) {
    return (
      <LayoutWrapper>
        <div className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white pt-20">
          <div className="container mx-auto px-4 py-12">
            <div className="animate-pulse space-y-8">
              <div className="h-10 bg-slate-700 rounded w-1/4"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="h-[400px] bg-slate-700 rounded"></div>
                <div className="space-y-4">
                  <div className="h-8 bg-slate-700 rounded w-3/4"></div>
                  <div className="h-6 bg-slate-700 rounded w-1/2"></div>
                  <div className="h-24 bg-slate-700 rounded"></div>
                  <div className="h-10 bg-slate-700 rounded w-1/3"></div>
                  <div className="h-12 bg-slate-700 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </LayoutWrapper>
    )
  }

  // 商品不存在
  if (!product) {
    return (
      <LayoutWrapper>
        <div className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white pt-20">
          <div className="container mx-auto px-4 py-12 text-center">
            <h1 className="text-3xl font-bold mb-4">商品不存在</h1>
            <p className="text-gray-400 mb-8">抱歉，您查找的商品不存在或已下架</p>
            <Button onClick={() => window.history.back()} className="bg-pink-500 hover:bg-pink-600">
              <ArrowLeft className="mr-2 h-4 w-4" />
              返回上一页
            </Button>
          </div>
        </div>
      </LayoutWrapper>
    )
  }

  return (
    <LayoutWrapper>
      <main className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white pt-20">
        <div className="container mx-auto px-4 py-12">
          {/* 返回按钮 */}
          <Button variant="ghost" className="mb-6 text-gray-400 hover:text-white" onClick={() => window.history.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回
          </Button>

          {/* 商品详情 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* 商品图片 */}
            <div className="bg-slate-800/30 rounded-lg overflow-hidden">
              <LazyImage
                src={product.imageUrl || "/placeholder.svg"}
                alt={product.name}
                width={600}
                height={600}
                className="w-full h-auto object-cover"
                priority
              />
            </div>

            {/* 商品信息 */}
            <div className="space-y-6">
              <h1 className="text-3xl font-bold">{product.name}</h1>

              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-pink-400">¥{product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-400 line-through">¥{product.originalPrice.toFixed(2)}</span>
                )}
                {product.originalPrice && (
                  <span className="bg-pink-500 text-white px-2 py-1 rounded text-sm">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% 折扣
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4">
                {product.isNew && <span className="bg-blue-500 text-white px-2 py-1 rounded text-sm">新品</span>}
                {product.isBestseller && (
                  <span className="bg-amber-500 text-white px-2 py-1 rounded text-sm">畅销</span>
                )}
                {product.stock && (
                  <span
                    className={`px-2 py-1 rounded text-sm ${product.stock > 10 ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}
                  >
                    库存: {product.stock}
                  </span>
                )}
              </div>

              <p className="text-gray-300">{product.description}</p>

              {/* 数量选择 */}
              <div className="flex items-center gap-4">
                <span className="text-gray-300">数量:</span>
                <div className="flex items-center">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-r-none border-pink-500/30"
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1}
                  >
                    -
                  </Button>
                  <div className="h-8 px-4 flex items-center justify-center border-y border-pink-500/30 bg-slate-800">
                    {quantity}
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-l-none border-pink-500/30"
                    onClick={() => handleQuantityChange(quantity + 1)}
                    disabled={product.stock && quantity >= product.stock}
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex flex-wrap gap-4">
                <Button className="bg-pink-500 hover:bg-pink-600 flex-1" onClick={handleAddToCart}>
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  加入购物车
                </Button>
                <Button variant="outline" className="border-pink-500/30 flex-1" onClick={handleToggleWishlist}>
                  <Heart
                    className={`mr-2 h-4 w-4 ${user && isInWishlist(product.id) ? "fill-pink-400 text-pink-400" : ""}`}
                  />
                  {user && isInWishlist(product.id) ? "已收藏" : "收藏"}
                </Button>
                <Button variant="outline" className="border-pink-500/30">
                  <Share2 className="mr-2 h-4 w-4" />
                  分享
                </Button>
              </div>

              {/* 商品标签 */}
              {product.tags && product.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag: string) => (
                    <span key={tag} className="bg-slate-700 text-gray-300 px-2 py-1 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 详情标签页 */}
          <Tabs defaultValue="description" value={activeTab} onValueChange={setActiveTab} className="mb-12">
            <TabsList className="bg-slate-800/50 border border-pink-500/30">
              <TabsTrigger value="description" className="data-[state=active]:bg-pink-500">
                商品详情
              </TabsTrigger>
              <TabsTrigger value="specifications" className="data-[state=active]:bg-pink-500">
                规格参数
              </TabsTrigger>
              <TabsTrigger value="reviews" className="data-[state=active]:bg-pink-500">
                用户评价
              </TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="mt-6">
              <div className="bg-slate-800/30 rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">商品详情</h2>
                <div className="prose prose-invert max-w-none">
                  <p>{product.description}</p>
                  {/* 这里可以添加更多详细描述，如HTML内容 */}
                </div>
              </div>
            </TabsContent>
            <TabsContent value="specifications" className="mt-6">
              <div className="bg-slate-800/30 rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">规格参数</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex justify-between p-2 border-b border-slate-700">
                    <span className="text-gray-400">品牌</span>
                    <span>{product.brand || "自有品牌"}</span>
                  </div>
                  <div className="flex justify-between p-2 border-b border-slate-700">
                    <span className="text-gray-400">类别</span>
                    <span>{product.category}</span>
                  </div>
                  <div className="flex justify-between p-2 border-b border-slate-700">
                    <span className="text-gray-400">材质</span>
                    <span>{product.material || "混合材质"}</span>
                  </div>
                  <div className="flex justify-between p-2 border-b border-slate-700">
                    <span className="text-gray-400">尺寸</span>
                    <span>{product.size || "标准尺寸"}</span>
                  </div>
                  <div className="flex justify-between p-2 border-b border-slate-700">
                    <span className="text-gray-400">重量</span>
                    <span>{product.weight || "0.5kg"}</span>
                  </div>
                  <div className="flex justify-between p-2 border-b border-slate-700">
                    <span className="text-gray-400">产地</span>
                    <span>{product.origin || "中国"}</span>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="reviews" className="mt-6">
              <ProductReviews productId={product.id} productName={product.name} />
            </TabsContent>
          </Tabs>

          {/* 推荐商品 */}
          <div className="mb-12">
            <ProductRecommendations userId={user?.id} currentProductId={product.id} title="猜您喜欢" showTabs={true} />
          </div>
        </div>
      </main>
    </LayoutWrapper>
  )
}
