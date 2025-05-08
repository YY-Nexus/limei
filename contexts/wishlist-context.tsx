"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface WishlistItem {
  productId: string
  name: string
  price: number
  imageUrl: string
  category: string
  addedAt: string
}

interface WishlistContextType {
  items: WishlistItem[]
  addItem: (item: Omit<WishlistItem, "addedAt">) => void
  removeItem: (productId: string) => void
  clearWishlist: () => void
  isInWishlist: (productId: string) => boolean
  totalItems: number
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([])
  const [isClient, setIsClient] = useState(false)

  // 客户端初始化
  useEffect(() => {
    setIsClient(true)
    const savedWishlist = localStorage.getItem("wishlist")
    if (savedWishlist) {
      try {
        setItems(JSON.parse(savedWishlist))
      } catch (error) {
        console.error("收藏夹数据解析错误:", error)
        localStorage.removeItem("wishlist")
      }
    }
  }, [])

  // 保存收藏夹到本地存储
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("wishlist", JSON.stringify(items))
    }
  }, [items, isClient])

  // 添加商品到收藏夹
  const addItem = (item: Omit<WishlistItem, "addedAt">) => {
    // 检查商品是否已在收藏夹中
    if (isInWishlist(item.productId)) {
      return
    }

    setItems((prevItems) => [
      ...prevItems,
      {
        ...item,
        addedAt: new Date().toISOString(),
      },
    ])
  }

  // 从收藏夹移除商品
  const removeItem = (productId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.productId !== productId))
  }

  // 清空收藏夹
  const clearWishlist = () => {
    setItems([])
  }

  // 检查商品是否在收藏夹中
  const isInWishlist = (productId: string) => {
    return items.some((item) => item.productId === productId)
  }

  // 计算总商品数
  const totalItems = items.length

  return (
    <WishlistContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        clearWishlist,
        isInWishlist,
        totalItems,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider")
  }
  return context
}
