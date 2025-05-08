// 库存管理服务

import { getProductById } from "./shop-data"

// 库存阈值常量
export const LOW_STOCK_THRESHOLD = 10

// 检查产品库存状态
export function checkStockStatus(productId: string): {
  inStock: boolean
  lowStock: boolean
  remainingStock: number
} {
  const product = getProductById(productId)

  if (!product) {
    return {
      inStock: false,
      lowStock: false,
      remainingStock: 0,
    }
  }

  return {
    inStock: product.stock > 0,
    lowStock: product.stock > 0 && product.stock <= LOW_STOCK_THRESHOLD,
    remainingStock: product.stock,
  }
}

// 检查是否有足够库存
export function hasEnoughStock(productId: string, quantity: number): boolean {
  const product = getProductById(productId)

  if (!product) {
    return false
  }

  return product.stock >= quantity
}

// 模拟减少库存（在实际应用中，这会是一个API调用）
export function reduceStock(productId: string, quantity: number): boolean {
  const product = getProductById(productId)

  if (!product || product.stock < quantity) {
    return false
  }

  // 在实际应用中，这里会更新数据库
  // 这里我们只是模拟成功
  return true
}

// 获取热门商品（库存较低的畅销品）
export function getHotSellingProducts(limit = 5) {
  // 在实际应用中，这会从数据库查询
  // 这里我们简单地返回一些模拟数据
  return []
}
