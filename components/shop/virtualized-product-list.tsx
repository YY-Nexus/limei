"use client"

import type React from "react"

import { useState, useEffect, useRef, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Heart, Eye } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useWishlist } from "@/contexts/wishlist-context"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { LazyImage } from "@/components/lazy-image"
import { recordUserAction, UserActionType } from "@/lib/recommendation-service"

interface VirtualizedProductListProps {
  products: any[]
  itemHeight?: number
  overscan?: number
}

export function VirtualizedProductList({ products, itemHeight = 400, overscan = 5 }: VirtualizedProductListProps) {
  const router = useRouter()
  const { addItem } = useCart()
  const { addItem: addToWishlist, isInWishlist, removeItem: removeFromWishlist } = useWishlist()
  const { user } = useAuth()
  const { toast } = useToast()

  const containerRef = useRef<HTMLDivElement>(null)
  const [visibleRange, setVisibleRange] = useState({ start: 0, end: 20 })
  const [containerHeight, setContainerHeight] = useState(0)
  const [columns, setColumns] = useState(4)

  // 计算列数
  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth < 640) {
        setColumns(1)
      } else if (window.innerWidth < 768) {
        setColumns(2)
      } else if (window.innerWidth < 1024) {
        setColumns(3)
      } else {
        setColumns(4)
      }
    }

    updateColumns()
    window.addEventListener("resize", updateColumns)
    return () => window.removeEventListener("resize", updateColumns)
  }, [])

  // 计算容器高度
  useEffect(() => {
    if (products.length === 0) return

    const rows = Math.ceil(products.length / columns)
    setContainerHeight(rows * itemHeight)
  }, [products.length, columns, itemHeight])

  // 处理滚动，更新可见范围
  const handleScroll = useCallback(() => {
    if (!containerRef.current) return

    const { scrollTop, clientHeight } = document.documentElement
    const containerTop = containerRef.current.offsetTop
    const viewportTop = Math.max(0, scrollTop - containerTop)
    const viewportBottom = viewportTop + clientHeight

    const rowStart = Math.floor(viewportTop / itemHeight)
    const rowEnd = Math.ceil(viewportBottom / itemHeight)

    const start = Math.max(0, rowStart * columns - overscan * columns)
    const end = Math.min(products.length, (rowEnd + 1) * columns + overscan * columns)

    setVisibleRange({ start, end })
  }, [columns, itemHeight, overscan, products.length])

  // 设置滚动监听
  useEffect(() => {
    handleScroll()
    window.addEventListener("scroll", handleScroll)
    window.addEventListener("resize", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
    }
  }, [handleScroll])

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

  // 计算商品位置
  const getItemStyle = (index: number) => {
    const row = Math.floor(index / columns)
    const col = index % columns
    const width = `${100 / columns}%`

    return {
      position: "absolute" as const,
      top: row * itemHeight,
      left: `${col * (100 / columns)}%`,
      width,
      height: itemHeight,
      padding: "0.75rem",
    }
  }

  // 渲染可见商品
  const visibleProducts = products.slice(visibleRange.start, visibleRange.end)

  if (products.length === 0) {
    return <div className="text-center py-12 text-gray-400">暂无商品</div>
  }

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: `${containerHeight}px` }}>
      {visibleProducts.map((product, i) => {
        const actualIndex = visibleRange.start + i

        return (
          <div key={product.id} style={getItemStyle(actualIndex)}>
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
                  <Heart
                    className={`w-4 h-4 ${user && isInWishlist(product.id) ? "fill-pink-400 text-pink-400" : ""}`}
                  />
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
                  <Button
                    size="sm"
                    className="bg-pink-500 hover:bg-pink-600"
                    onClick={(e) => handleAddToCart(product, e)}
                  >
                    <ShoppingCart className="w-3 h-3 mr-1" />
                    加入购物车
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      })}
    </div>
  )
}
