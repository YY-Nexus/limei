"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Heart, Eye } from "lucide-react"
import { useRouter } from "next/navigation"
import { useCart } from "@/contexts/cart-context"

interface RelatedProductsProps {
  products: any[]
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  const router = useRouter()
  const { addItem } = useCart()

  if (products.length === 0) {
    return <div className="text-center text-gray-400 py-8">暂无相关产品</div>
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product, index) => (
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
                className="absolute top-2 left-2 bg-white/10 backdrop-blur-sm hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation()
                  console.log("添加到收藏:", product.name)
                }}
              >
                <Heart className="w-4 h-4" />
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
                  <div className="text-pink-400 font-bold">¥{product.price.toFixed(2)}</div>
                  {product.originalPrice && (
                    <div className="text-gray-400 text-sm line-through">¥{product.originalPrice.toFixed(2)}</div>
                  )}
                </div>
              </div>
              <div className="flex justify-between mt-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-pink-400 border-pink-500/30"
                  onClick={() => router.push(`/shop/product/${product.id}`)}
                >
                  <Eye className="w-3 h-3 mr-1" />
                  详情
                </Button>
                <Button
                  size="sm"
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
                  <ShoppingCart className="w-3 h-3 mr-1" />
                  加入购物车
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
