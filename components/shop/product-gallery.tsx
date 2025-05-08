"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Heart, Eye } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useCart } from "@/contexts/cart-context"
import { useWishlist } from "@/contexts/wishlist-context"
import { useAuth } from "@/contexts/auth-context"
import { AuthModal } from "@/components/auth/auth-modal"
import { useToast } from "@/hooks/use-toast"
import { getAllProducts } from "@/lib/shop-data"

interface Product {
  id: string
  name: string
  category: string
  price: number
  originalPrice?: number
  imageUrl: string
  description: string
  isNew: boolean
  isBestseller: boolean
}

interface ProductGalleryProps {
  products?: Product[]
}

export function ProductGallery({ products }: ProductGalleryProps) {
  const router = useRouter()
  const { addItem } = useCart()
  const { addItem: addToWishlist, isInWishlist, removeItem: removeFromWishlist } = useWishlist()
  const { user } = useAuth()
  const { toast } = useToast()
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  // 如果没有传入产品，则使用所有产品
  const allProducts = products || getAllProducts()

  // 根据选择的类别筛选产品
  const categories = ["all", "服饰", "家居", "文具", "艺术", "音乐"]
  const filteredProducts =
    selectedCategory === "all" ? allProducts : allProducts.filter((product) => product.category === selectedCategory)

  // 处理添加到收藏夹
  const handleToggleWishlist = (product: Product, event: React.MouseEvent) => {
    event.stopPropagation()

    if (!user) {
      setIsAuthModalOpen(true)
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
      toast({
        title: "已添加到收藏",
        description: `${product.name} 已添加到收藏夹`,
      })
    }
  }

  return (
    <div className="space-y-6">
      {!products && (
        <Tabs defaultValue="all" value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
          <TabsList className="bg-slate-800/50 border border-pink-500/30 p-1 flex flex-wrap h-auto">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category} className="data-[state=active]:bg-pink-500">
                {category === "all" ? "全部" : category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="bg-slate-800/50 border-pink-500/20 hover:border-pink-500/50 transition-colors overflow-hidden h-full">
                <div
                  className="aspect-square relative overflow-hidden cursor-pointer"
                  onClick={() => router.push(`/shop/product/${product.id}`)}
                >
                  <img
                    src={product.imageUrl || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-2 right-2 flex flex-col gap-2">
                    {product.isNew && <Badge className="bg-blue-500">新品</Badge>}
                    {product.isBestseller && <Badge className="bg-amber-500">畅销</Badge>}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={`absolute top-2 left-2 backdrop-blur-sm ${
                      user && isInWishlist(product.id)
                        ? "bg-pink-500/20 hover:bg-pink-500/30 text-pink-400"
                        : "bg-white/10 hover:bg-white/20"
                    }`}
                    onClick={(e) => handleToggleWishlist(product, e)}
                  >
                    <Heart className={`w-5 h-5 ${user && isInWishlist(product.id) ? "fill-pink-400" : ""}`} />
                  </Button>
                </div>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3
                      className="font-medium text-white cursor-pointer hover:text-pink-400 transition-colors"
                      onClick={() => router.push(`/shop/product/${product.id}`)}
                    >
                      {product.name}
                    </h3>
                    <div className="text-right">
                      <div className="text-pink-400 font-bold">¥{product.price}</div>
                      {product.originalPrice && (
                        <div className="text-gray-400 text-sm line-through">¥{product.originalPrice}</div>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm line-clamp-2">{product.description}</p>
                </CardContent>
                <CardFooter className="border-t border-slate-700 pt-3 flex justify-between">
                  <Button
                    variant="outline"
                    className="text-pink-400 border-pink-500/30"
                    onClick={() => router.push(`/shop/product/${product.id}`)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    查看详情
                  </Button>
                  <Button
                    className="bg-pink-500 hover:bg-pink-600"
                    onClick={() =>
                      addItem({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        imageUrl: product.imageUrl,
                        category: product.category,
                      })
                    }
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    加入购物车
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="text-xl font-bold mb-2">未找到相关产品</h3>
          <p className="text-gray-400 mb-6">尝试调整筛选条件或搜索其他关键词</p>
          <Button
            variant="outline"
            className="border-pink-500/30"
            onClick={() => {
              setSelectedCategory("all")
              if (products) {
                // 如果是在主页面，重置筛选
                router.push("/shop")
              }
            }}
          >
            查看所有产品
          </Button>
        </div>
      )}

      {/* 产品详情弹窗 */}
      <Dialog open={!!selectedProduct} onOpenChange={(open) => !open && setSelectedProduct(null)}>
        <DialogContent className="bg-slate-800 border-pink-500/30 text-white max-w-3xl">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl">{selectedProduct.name}</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                <div>
                  <img
                    src={selectedProduct.imageUrl || "/placeholder.svg"}
                    alt={selectedProduct.name}
                    className="w-full h-auto rounded-md"
                  />
                  <div className="flex flex-wrap gap-2 mt-4">
                    <Badge>{selectedProduct.category}</Badge>
                    {selectedProduct.isNew && <Badge className="bg-blue-500">新品</Badge>}
                    {selectedProduct.isBestseller && <Badge className="bg-amber-500">畅销</Badge>}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-pink-400 text-xl font-bold">¥{selectedProduct.price}</div>
                      {selectedProduct.originalPrice && (
                        <div className="text-gray-400 text-sm line-through">¥{selectedProduct.originalPrice}</div>
                      )}
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      className={`${
                        user && isInWishlist(selectedProduct.id)
                          ? "bg-pink-500/20 border-pink-500 text-pink-400"
                          : "border-pink-500/30"
                      }`}
                      onClick={(e) => handleToggleWishlist(selectedProduct, e)}
                    >
                      <Heart className={`w-5 h-5 ${user && isInWishlist(selectedProduct.id) ? "fill-pink-400" : ""}`} />
                    </Button>
                  </div>
                  <div>
                    <h4 className="font-medium text-white mb-2">产品详情</h4>
                    <p className="text-gray-300 text-sm">{selectedProduct.description}</p>
                  </div>
                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      className="flex-1 border-pink-500/30"
                      onClick={() => {
                        setSelectedProduct(null)
                        router.push(`/shop/product/${selectedProduct.id}`)
                      }}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      查看详情
                    </Button>
                    <Button
                      className="flex-1 bg-pink-500 hover:bg-pink-600"
                      onClick={() =>
                        addItem({
                          id: selectedProduct.id,
                          name: selectedProduct.name,
                          price: selectedProduct.price,
                          imageUrl: selectedProduct.imageUrl,
                          category: selectedProduct.category,
                        })
                      }
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      加入购物车
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {filteredProducts.length > 0 && (
        <div className="flex justify-center mt-8">
          <Button variant="outline" className="bg-slate-800/50 border-pink-500/30 text-white">
            查看更多产品
          </Button>
        </div>
      )}

      {/* 登录/注册模态框 */}
      <AuthModal
        open={isAuthModalOpen}
        onOpenChange={setIsAuthModalOpen}
        onSuccess={() => {
          setIsAuthModalOpen(false)
          toast({
            title: "登录成功",
            description: "现在您可以收藏喜欢的商品了",
          })
        }}
      />
    </div>
  )
}
