"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ShoppingCart, X, Plus, Minus, Trash2, ShoppingBag, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart, type CartItem } from "@/contexts/cart-context"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { hasEnoughStock, checkStockStatus } from "@/lib/inventory-service"
import { useToast } from "@/hooks/use-toast"

export function Cart() {
  const { items, totalItems, totalPrice, removeItem, updateQuantity, clearCart, isCartOpen, setIsCartOpen } = useCart()
  const [stockWarnings, setStockWarnings] = useState<Record<string, boolean>>({})
  const { toast } = useToast()
  const router = useRouter()

  // 处理结账
  const handleCheckout = () => {
    // 检查所有商品的库存
    const stockIssues = items.filter((item) => !hasEnoughStock(item.id, item.quantity))

    if (stockIssues.length > 0) {
      // 标记库存不足的商品
      const warnings: Record<string, boolean> = {}
      stockIssues.forEach((item) => {
        warnings[item.id] = true
      })
      setStockWarnings(warnings)

      toast({
        title: "库存不足",
        description: "部分商品库存不足，请调整数量后再结账",
        variant: "destructive",
      })
      return
    }

    // 导航到结账页面
    setIsCartOpen(false)
    router.push("/checkout")
  }

  // 处理数量更新
  const handleQuantityUpdate = (id: string, newQuantity: number) => {
    // 检查库存
    if (newQuantity > 0 && !hasEnoughStock(id, newQuantity)) {
      const stockStatus = checkStockStatus(id)

      toast({
        title: "库存不足",
        description: `该商品仅剩 ${stockStatus.remainingStock} 件`,
        variant: "destructive",
      })

      // 将数量设置为可用库存量
      updateQuantity(id, stockStatus.remainingStock)
      return
    }

    // 清除该商品的库存警告
    if (stockWarnings[id]) {
      setStockWarnings((prev) => {
        const newWarnings = { ...prev }
        delete newWarnings[id]
        return newWarnings
      })
    }

    updateQuantity(id, newQuantity)
  }

  return (
    <>
      {/* 购物车按钮 */}
      <div className="relative">
        <Button
          variant="outline"
          size="icon"
          className="relative bg-slate-800/50 border-pink-500/30 text-white"
          onClick={() => setIsCartOpen(true)}
        >
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 && (
            <Badge className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs min-w-[1.25rem] h-5 flex items-center justify-center">
              {totalItems}
            </Badge>
          )}
        </Button>
      </div>

      {/* 购物车侧边栏 */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          >
            <motion.div
              className="absolute right-0 top-0 h-full w-full max-w-md bg-slate-900 p-6 shadow-xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-pink-400" />
                  购物车
                </h2>
                <Button variant="ghost" size="icon" onClick={() => setIsCartOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                  <ShoppingBag className="h-16 w-16 text-slate-600 mb-4" />
                  <p className="text-slate-400 mb-4">您的购物车是空的</p>
                  <Button variant="outline" onClick={() => setIsCartOpen(false)}>
                    继续购物
                  </Button>
                </div>
              ) : (
                <>
                  <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-14rem)]">
                    {items.map((item) => (
                      <CartItemCard
                        key={item.id}
                        item={item}
                        hasStockWarning={!!stockWarnings[item.id]}
                        onUpdateQuantity={handleQuantityUpdate}
                        onRemove={removeItem}
                      />
                    ))}
                  </div>

                  <div className="border-t border-slate-700 mt-6 pt-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-300">商品数量</span>
                      <span className="font-medium text-white">{totalItems} 件</span>
                    </div>
                    <div className="flex justify-between mb-6">
                      <span className="text-slate-300">总计</span>
                      <span className="font-bold text-xl text-pink-400">¥{totalPrice.toFixed(2)}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Button variant="outline" className="border-pink-500/30" onClick={() => clearCart()}>
                        <Trash2 className="h-4 w-4 mr-2" />
                        清空购物车
                      </Button>
                      <Button
                        className="bg-pink-500 hover:bg-pink-600"
                        onClick={handleCheckout}
                        disabled={Object.keys(stockWarnings).length > 0}
                      >
                        结算
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// 购物车商品卡片组件
function CartItemCard({
  item,
  hasStockWarning,
  onUpdateQuantity,
  onRemove,
}: {
  item: CartItem
  hasStockWarning: boolean
  onUpdateQuantity: (id: string, quantity: number) => void
  onRemove: (id: string) => void
}) {
  const stockStatus = checkStockStatus(item.id)

  return (
    <div className={cn("flex gap-3 bg-slate-800/50 p-3 rounded-lg", hasStockWarning && "border border-red-500/50")}>
      <div className="w-20 h-20 bg-slate-700 rounded overflow-hidden">
        <img src={item.imageUrl || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1">
        <div className="flex justify-between">
          <h3 className="font-medium text-white">{item.name}</h3>
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onRemove(item.id)}>
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="text-sm text-slate-300 mb-2">{item.category}</div>

        {hasStockWarning && (
          <div className="flex items-center text-red-400 text-xs mb-2">
            <AlertTriangle className="h-3 w-3 mr-1" />
            <span>库存不足，仅剩 {stockStatus.remainingStock} 件</span>
          </div>
        )}

        {!hasStockWarning && stockStatus.lowStock && (
          <div className="text-yellow-400 text-xs mb-2">仅剩 {stockStatus.remainingStock} 件</div>
        )}

        <div className="flex justify-between items-center">
          <div className="font-medium text-pink-400">¥{item.price.toFixed(2)}</div>
          <div className="flex items-center">
            <Button
              variant="outline"
              size="icon"
              className="h-6 w-6 rounded-full border-slate-600"
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="w-8 text-center">{item.quantity}</span>
            <Button
              variant="outline"
              size="icon"
              className="h-6 w-6 rounded-full border-slate-600"
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              disabled={item.quantity >= stockStatus.remainingStock}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
