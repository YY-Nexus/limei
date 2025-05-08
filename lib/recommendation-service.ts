// 推荐系统服务
import { getAllProducts } from "./shop-data"

// 用户行为类型
export enum UserActionType {
  VIEW = "view",
  ADD_TO_CART = "add_to_cart",
  PURCHASE = "purchase",
  WISHLIST = "wishlist",
  REVIEW = "review",
}

// 用户行为记录
interface UserAction {
  userId: string
  productId: string
  type: UserActionType
  timestamp?: string
}

// 模拟用户行为数据存储
const userActions: UserAction[] = []

// 模拟产品浏览历史
const viewHistory: Record<string, string[]> = {}

// 模拟产品热门度
const productPopularity: Record<string, number> = {}

// 记录用户行为
export function recordUserAction(action: UserAction): void {
  // 添加时间戳
  const actionWithTimestamp = {
    ...action,
    timestamp: new Date().toISOString(),
  }

  // 保存行为记录
  userActions.push(actionWithTimestamp)

  // 更新浏览历史
  if (action.type === UserActionType.VIEW) {
    if (!viewHistory[action.userId]) {
      viewHistory[action.userId] = []
    }

    // 将商品ID添加到历史记录的开头
    const history = viewHistory[action.userId]
    const index = history.indexOf(action.productId)

    // 如果已存在，先移除
    if (index !== -1) {
      history.splice(index, 1)
    }

    // 添加到开头
    history.unshift(action.productId)

    // 限制历史记录长度
    if (history.length > 20) {
      history.pop()
    }
  }

  // 更新产品热门度
  if (!productPopularity[action.productId]) {
    productPopularity[action.productId] = 0
  }

  // 不同行为有不同的权重
  switch (action.type) {
    case UserActionType.VIEW:
      productPopularity[action.productId] += 1
      break
    case UserActionType.ADD_TO_CART:
      productPopularity[action.productId] += 3
      break
    case UserActionType.WISHLIST:
      productPopularity[action.productId] += 2
      break
    case UserActionType.PURCHASE:
      productPopularity[action.productId] += 5
      break
    case UserActionType.REVIEW:
      productPopularity[action.productId] += 2
      break
  }
}

// 获取用户最近浏览的商品
export function getRecentlyViewedProducts(userId: string, limit = 10): string[] {
  if (!viewHistory[userId]) {
    return []
  }

  return viewHistory[userId].slice(0, limit)
}

// 获取热门商品
export function getPopularProducts(limit = 10): any[] {
  const allProducts = getAllProducts()

  // 为所有产品设置默认热门度
  allProducts.forEach((product) => {
    if (!productPopularity[product.id]) {
      productPopularity[product.id] = 0
    }
  })

  // 按热门度排序
  return allProducts
    .sort((a, b) => {
      const popularityA = productPopularity[a.id] || 0
      const popularityB = productPopularity[b.id] || 0

      // 如果热门度相同，则bestseller优先
      if (popularityA === popularityB) {
        if (a.isBestseller && !b.isBestseller) return -1
        if (!a.isBestseller && b.isBestseller) return 1
        return 0
      }

      return popularityB - popularityA
    })
    .slice(0, limit)
}

// 获取新品
export function getNewProducts(limit = 10): any[] {
  const allProducts = getAllProducts()

  // 按是否为新品和ID排序
  return allProducts
    .filter((product) => product.isNew)
    .sort((a, b) => {
      // 如果都是新品，则按ID排序（假设ID越大越新）
      return Number.parseInt(b.id) - Number.parseInt(a.id)
    })
    .slice(0, limit)
}

// 计算商品相似度（基于类别）
function calculateSimilarity(productA: any, productB: any): number {
  let similarity = 0

  // 相同类别加分
  if (productA.category === productB.category) {
    similarity += 3
  }

  // 价格相近加分（价格差异在20%以内）
  const priceDiff = Math.abs(productA.price - productB.price) / Math.max(productA.price, productB.price)
  if (priceDiff < 0.2) {
    similarity += 2
  }

  // 都是新品或畅销品加分
  if (productA.isNew && productB.isNew) {
    similarity += 1
  }

  if (productA.isBestseller && productB.isBestseller) {
    similarity += 1
  }

  return similarity
}

// 获取相似商品
export function getSimilarProducts(productId: string, limit = 4): any[] {
  const allProducts = getAllProducts()
  const product = allProducts.find((p) => p.id === productId)

  if (!product) {
    return []
  }

  // 计算所有商品与当前商品的相似度
  return allProducts
    .filter((p) => p.id !== productId) // 排除自身
    .map((p) => ({
      ...p,
      similarity: calculateSimilarity(product, p),
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit)
    .map(({ similarity, ...product }) => product) // 移除similarity属性
}

// 获取推荐商品
export function getRecommendations(userId: string | null, currentProductId: string | null, limit = 8): any[] {
  const allProducts = getAllProducts()

  // 如果有当前商品ID，优先推荐相似商品
  if (currentProductId) {
    const similarProducts = getSimilarProducts(currentProductId, limit)
    if (similarProducts.length >= limit) {
      return similarProducts
    }

    // 如果相似商品不足，补充热门商品
    const existingIds = new Set(similarProducts.map((p) => p.id))
    const popularProducts = getPopularProducts(limit * 2)
      .filter((p) => p.id !== currentProductId && !existingIds.has(p.id))
      .slice(0, limit - similarProducts.length)

    return [...similarProducts, ...popularProducts]
  }

  // 如果有用户ID，基于用户历史推荐
  if (userId) {
    // 获取用户最近浏览的商品
    const recentlyViewedIds = getRecentlyViewedProducts(userId)

    // 如果有浏览历史，基于历史推荐相似商品
    if (recentlyViewedIds.length > 0) {
      const recommendedProducts: any[] = []
      const existingIds = new Set<string>()

      // 为每个最近浏览的商品找相似商品
      for (const viewedId of recentlyViewedIds) {
        if (recommendedProducts.length >= limit) break

        const similarProducts = getSimilarProducts(viewedId, limit).filter((p) => !existingIds.has(p.id))

        for (const product of similarProducts) {
          if (recommendedProducts.length >= limit) break
          if (!existingIds.has(product.id)) {
            recommendedProducts.push(product)
            existingIds.add(product.id)
          }
        }
      }

      // 如果推荐商品不足，补充热门商品
      if (recommendedProducts.length < limit) {
        const popularProducts = getPopularProducts(limit * 2)
          .filter((p) => !existingIds.has(p.id))
          .slice(0, limit - recommendedProducts.length)

        return [...recommendedProducts, ...popularProducts]
      }

      return recommendedProducts
    }
  }

  // 默认返回热门商品
  return getPopularProducts(limit)
}
